Object.assign(window.Auth = window.Auth || {}, {
    _user: null,
    _fbUser: null,
    _isReady: false,
    _readyPromise: null,
    _resolveReady: null,
    init: () => {
        let fallbackTimeoutId;
        window.Auth._readyPromise = new Promise((resolve) => {
            window.Auth._resolveReady = () => {
                if (fallbackTimeoutId) clearTimeout(fallbackTimeoutId);
                if (!window.Auth._isReady) {
                    window.Auth._isReady = true;
                    resolve();
                }
            };
        });

        const savedUser = localStorage.getItem('eroi_user');
        if (savedUser) {
            try {
                window.Auth._user = JSON.parse(savedUser);
            } catch(e) {
                window.Auth._user = null;
                localStorage.removeItem('eroi_user');
            }
        }

        if (window.fbAuth) {
            fallbackTimeoutId = setTimeout(() => {
                console.warn("Timeout Firebase Auth/Firestore: forzo il completamento del caricamento.");
                window.Auth._resolveReady();
            }, 4000);

            window.fbAuth.getRedirectResult().catch(e => {
                console.error("Errore post-redirect Google:", e);
            });

            window.fbAuth.onAuthStateChanged(async (user) => {
                if (user) {
                    window.Auth._fbUser = user;
                    try {
                        await window.Auth._handleFirebaseUser(user);
                    } finally {
                        window.Auth._resolveReady();
                        window.dispatchEvent(new CustomEvent('authChange'));
                    }
                } else {
                    window.Auth._fbUser = null;
                    const isLocalOnly = window.Auth._user && (window.Auth._user.isGuest || (window.Auth._user.uid && String(window.Auth._user.uid).startsWith('std_')));
                    if (!isLocalOnly) {
                        window.Auth._user = null;
                        localStorage.removeItem('eroi_user');
                    }
                    window.Auth._resolveReady();
                    window.dispatchEvent(new CustomEvent('authChange'));
                }
            });
        } else {
            window.Auth._resolveReady();
        }
    },

    whenReady: () => {
        return window.Auth._readyPromise;
    },

    _handleFirebaseUser: async (fbUser) => {
        const isValidAvatar = (val) => {
            if (!val || typeof val !== 'string') return false;
            const v = val.trim();
            return !!v && v !== 'assets/avatar.png' && v !== '/assets/avatar.png';
        };
        const email = (fbUser && fbUser.email) ? fbUser.email.toLowerCase() : '';
        const isSuperAdmin = (email === 'prof.memmo@gmail.com');
        const isStudentVirtual = (fbUser && fbUser.uid && fbUser.uid.startsWith('stud_')) || (email && email.includes('@studente.profmemmo.it'));
        const rawLocalAvatar = (localStorage.getItem('hub_user_avatar') || localStorage.getItem('fanta_user_avatar') || '').trim();
        const localAvatar = (isValidAvatar(rawLocalAvatar) && (isSuperAdmin || !rawLocalAvatar.includes('prof-memmo-avatar'))) ? rawLocalAvatar : '';
        const localStudentName = (localStorage.getItem('pm_student_name') || localStorage.getItem('hub_user_name') || '').trim();

        try {
            let hubRole = isSuperAdmin ? 'admin' : 'studente';
            let hubName = isSuperAdmin ? 'Prof. Memmo' : (fbUser.displayName || (isStudentVirtual && localStudentName) || 'Eroe');
            let resolvedAvatar = isValidAvatar(fbUser.photoURL) ? fbUser.photoURL.trim() : '';

            // Impostazione immediata dell'utente per evitare race condition
            window.Auth._user = {
                uid: fbUser.uid,
                name: hubName,
                avatar: resolvedAvatar || localAvatar || 'assets/avatars/6.png',
                role: isSuperAdmin ? 'admin' : (isStudentVirtual ? 'studente' : 'docente'),
                points: 0,
                isGuest: false,
                email: fbUser.email,
                setupComplete: true,
                approved: true,
                createdAt: new Date().toISOString()
            };

            let hubDocExists = false;
            // 1. Verifica sull'Hub Centrale (Single Sign-On Auth)
            try {
                const hubDoc = await window.fbDb.collection('hub_users').doc(fbUser.uid).get();
                if (hubDoc.exists) {
                    hubDocExists = true;
                    const hubData = hubDoc.data();
                    if (hubData.role === 'admin' || isSuperAdmin) {
                        hubRole = 'admin';
                    } else if (hubData.role === 'docente') {
                        hubRole = 'docente';
                    } else if (hubData.role === 'viandante' || hubData.role === 'forestiero') {
                        hubRole = 'forestiero';
                    } else {
                        hubRole = 'studente';
                    }
                    if (hubData.anagrafica && hubData.anagrafica.nome) {
                        hubName = hubData.anagrafica.nome;
                    }
                    const hubAv = hubData.avatar || (hubData.anagrafica && hubData.anagrafica.avatar);
                    if (isValidAvatar(hubAv)) {
                        resolvedAvatar = hubAv.trim();
                    }
                    if (hubData.classId) window.Auth._user.classId = hubData.classId;
                    if (hubData.studentId) window.Auth._user.studentId = hubData.studentId;
                    if (hubData.teacherId) window.Auth._user.teacherId = hubData.teacherId;
                    if (hubData.nickname) window.Auth._user.nickname = hubData.nickname;
                    if (!isSuperAdmin && hubData.statusAccount && (hubData.statusAccount === 'rejected' || hubData.statusAccount === 'suspended')) {
                        alert("Accesso negato: L'account è stato sospeso nell'Hub.");
                        window.location.href = 'https://prof-memmo.github.io/prof-memmo-gestione-siti/portal.html';
                        return;
                    }
                } else if (isStudentVirtual) {
                    hubDocExists = true;
                    hubRole = 'studente';
                    if (localAvatar && !resolvedAvatar) {
                        resolvedAvatar = localAvatar;
                    }
                    // Fallback cloud da hub_classes se localStorage non contiene l'avatar dello studente
                    if (!resolvedAvatar) {
                        try {
                            let sClassId = '';
                            let sStudentId = '';
                            try {
                                const tokRes = await fbUser.getIdTokenResult();
                                if (tokRes && tokRes.claims) {
                                    sClassId = tokRes.claims.classId || '';
                                    sStudentId = tokRes.claims.studentId || '';
                                }
                            } catch (eTok) {}
                            if (!sClassId && fbUser.uid && fbUser.uid.startsWith('stud_')) {
                                const parts = fbUser.uid.split('_');
                                if (parts.length >= 3) {
                                    sClassId = parts[1];
                                    if (!sStudentId) sStudentId = parts.slice(2).join('_');
                                }
                            }
                            if (sClassId) {
                                const cSnap = await window.fbDb.collection('hub_classes').doc(sClassId).get();
                                if (cSnap.exists) {
                                    const cData = cSnap.data() || {};
                                    const students = Array.isArray(cData.students) ? cData.students : [];
                                    const found = students.find(s => s && (s.studentAuthUid === fbUser.uid || (sStudentId && s.studentId === sStudentId)));
                                    if (found && isValidAvatar(found.avatar)) {
                                        resolvedAvatar = found.avatar.trim();
                                    }
                                }
                            }
                        } catch (eCls) {
                            console.warn("Recupero avatar studente da hub_classes:", eCls);
                        }
                    }
                }
            } catch (err) {
                console.warn("Verifica Hub (fallback locale):", err);
            }

            if (!resolvedAvatar && localAvatar) {
                resolvedAvatar = localAvatar;
            }

            // 2. Impostazione profilo utente sincronizzato
            window.Auth._user.role = isSuperAdmin ? 'admin' : (hubRole || 'studente');
            window.Auth._user.name = isSuperAdmin ? 'Prof. Memmo' : hubName;
            window.Auth._user.setupComplete = (hubDocExists || isSuperAdmin);
            window.Auth._user.approved = true;

            // 3. Lettura/scrittura documento users gioco per salvare XP/Dobloni
            try {
                const doc = await window.fbDb.collection('users').doc(fbUser.uid).get();
                if (doc.exists) {
                    const cloudData = doc.data() || {};
                    const finalAvatar = resolvedAvatar || (isValidAvatar(cloudData.avatar) ? cloudData.avatar.trim() : '') || 'assets/avatars/6.png';
                    window.Auth._user = { ...cloudData, ...window.Auth._user, avatar: finalAvatar };
                    if (!isValidAvatar(cloudData.avatar) && isValidAvatar(finalAvatar)) {
                        await window.fbDb.collection('users').doc(fbUser.uid).set({ avatar: finalAvatar }, { merge: true }).catch(() => {});
                    }
                } else {
                    window.Auth._user.avatar = resolvedAvatar || 'assets/avatars/6.png';
                    await window.fbDb.collection('users').doc(fbUser.uid).set(window.Auth._user, { merge: true });
                }
            } catch (dbErr) {
                window.Auth._user.avatar = resolvedAvatar || 'assets/avatars/6.png';
                console.warn("Recupero documento users gioco:", dbErr);
            }

            if (isValidAvatar(window.Auth._user.avatar)) {
                try { localStorage.setItem('hub_user_avatar', window.Auth._user.avatar); } catch (eLs) {}
            }

            localStorage.setItem('eroi_user', JSON.stringify(window.Auth._user));
            if (window.EroiDB && typeof window.EroiDB.saveUser === 'function') {
                window.EroiDB.saveUser(window.Auth._user.email, window.Auth._user);
            }

            // Sincronizzazione automatica del profilo studente in locale
            if (window.EroiDB && typeof window.EroiDB.getStudentProfile === 'function') {
                const userEmail = (window.Auth._user.email || '').toLowerCase();
                let existingStud = window.EroiDB.getStudentProfile(userEmail);
                const sName = window.Auth._user.name || window.Auth._user.nickname || fbUser.displayName || 'Studente';
                const sAvatar = (isValidAvatar(window.Auth._user.avatar) ? window.Auth._user.avatar : '') || (isValidAvatar(fbUser.photoURL) ? fbUser.photoURL : '') || localAvatar || 'assets/avatars/6.png';
                if (!existingStud) {
                    existingStud = {
                        email: userEmail,
                        name: sName,
                        avatar: sAvatar,
                        avatarClass: 'Esploratore',
                        level: 1,
                        xp: window.Auth._user.points || 0,
                        dracme: 100,
                        stats: { coraggio: 10, astuzia: 10, sapienza: 10, onore: 10, missionsCompleted: 0, questionsAnswered: 0, perfectScores: 0 },
                        inventory: [],
                        visitedRegions: [],
                        discoveredNodes: [],
                        completedMissions: [],
                        activeMissions: [],
                        diario: [],
                        unlockedAreas: ['Accademia']
                    };
                    window.EroiDB.saveStudentProfile(userEmail, existingStud);
                } else {
                    let changed = false;
                    if (sName && (!existingStud.name || existingStud.name === 'Studente')) {
                        existingStud.name = sName;
                        changed = true;
                    }
                    if (isValidAvatar(sAvatar) && (!isValidAvatar(existingStud.avatar) || existingStud.avatar !== sAvatar)) {
                        existingStud.avatar = sAvatar;
                        changed = true;
                    }
                    if (changed) {
                        window.EroiDB.saveStudentProfile(userEmail, existingStud);
                    }
                }
            }
            
            window.Auth._resolveReady();
            
            if (typeof hideLoginOverlay === 'function') hideLoginOverlay();
            
            if (window.Progress && typeof window.Progress.load === 'function') {
                await window.Progress.load();
            }

            window.dispatchEvent(new CustomEvent('authChange'));

        } catch (e) {
            console.error("Errore recupero/creazione dati cloud:", e);
            
            window.Auth._user = {
                uid: fbUser.uid,
                name: isSuperAdmin ? 'Prof. Memmo' : (fbUser.displayName || (isStudentVirtual && localStudentName) || (email ? email.split('@')[0] : 'Eroe')),
                avatar: (isValidAvatar(fbUser.photoURL) ? fbUser.photoURL.trim() : '') || localAvatar || 'assets/avatars/6.png',
                role: isSuperAdmin ? 'admin' : (isStudentVirtual ? 'studente' : 'docente'),
                points: 0,
                isGuest: false,
                email: fbUser.email,
                setupComplete: true,
                approved: true,
                createdAt: new Date().toISOString()
            };
            
            localStorage.setItem('eroi_user', JSON.stringify(window.Auth._user));
            if (window.EroiDB && typeof window.EroiDB.saveUser === 'function') {
                window.EroiDB.saveUser(window.Auth._user.email, window.Auth._user);
            }

            // Sincronizzazione automatica del profilo studente in locale
            if (window.EroiDB && typeof window.EroiDB.getStudentProfile === 'function') {
                const userEmail = (window.Auth._user.email || '').toLowerCase();
                let existingStud = window.EroiDB.getStudentProfile(userEmail);
                const sName = window.Auth._user.name || window.Auth._user.nickname || fbUser.displayName || 'Studente';
                const sAvatar = (isValidAvatar(window.Auth._user.avatar) ? window.Auth._user.avatar : '') || (isValidAvatar(fbUser.photoURL) ? fbUser.photoURL : '') || localAvatar || 'assets/avatars/6.png';
                if (!existingStud) {
                    existingStud = {
                        email: userEmail,
                        name: sName,
                        avatar: sAvatar,
                        avatarClass: 'Esploratore',
                        level: 1,
                        xp: window.Auth._user.points || 0,
                        dracme: 100,
                        stats: { coraggio: 10, astuzia: 10, sapienza: 10, onore: 10, missionsCompleted: 0, questionsAnswered: 0, perfectScores: 0 },
                        inventory: [],
                        visitedRegions: [],
                        discoveredNodes: [],
                        completedMissions: [],
                        activeMissions: [],
                        diario: [],
                        unlockedAreas: ['Accademia']
                    };
                    window.EroiDB.saveStudentProfile(userEmail, existingStud);
                } else {
                    let changed = false;
                    if (sName && (!existingStud.name || existingStud.name === 'Studente')) {
                        existingStud.name = sName;
                        changed = true;
                    }
                    if (isValidAvatar(sAvatar) && (!isValidAvatar(existingStud.avatar) || existingStud.avatar !== sAvatar)) {
                        existingStud.avatar = sAvatar;
                        changed = true;
                    }
                    if (changed) {
                        window.EroiDB.saveStudentProfile(userEmail, existingStud);
                    }
                }
            }
            window.Auth._resolveReady();
            if (typeof hideLoginOverlay === 'function') hideLoginOverlay();
            window.dispatchEvent(new CustomEvent('authChange'));
        }
    }
});

// We must call init after it's defined, but wait till it's all loaded.
// It's safer to do this at the end of the modules, or just call it here:
setTimeout(() => { if (window.Auth.init) window.Auth.init(); }, 0);
