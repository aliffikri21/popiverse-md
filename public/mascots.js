/**
 * 3D Mascot Models for Popiverse Mahadewa Clone
 * Characters: Ryuhi, Milky, Mato, Suro, Boyo
 * Built with Three.js procedural toy-core / vinyl-figure aesthetic
 * matching the game's rounded, glossy, vibrant island style.
 */

(function (global) {
    const MASCOT_IDS = ['ryuhi', 'milky', 'mato', 'suro', 'boyo'];

    const MASCOT_META = {
        ryuhi: { name: 'Ryuhi', color: '#C82348' },
        milky: { name: 'Milky', color: '#8E67D6' },
        mato:  { name: 'Mato',  color: '#BCE3F7' },
        suro:  { name: 'Suro',  color: '#2D4554' },
        boyo:  { name: 'Boyo',  color: '#4D6026' }
    };

    function mat(color, roughness = 0.35, metalness = 0.05) {
        return new THREE.MeshStandardMaterial({ color, roughness, metalness });
    }

    function capsuleGeo(radius, length, radialSegments = 12) {
        return new THREE.CylinderGeometry(radius, radius, length + radius * 1.4, radialSegments);
    }

    function addMesh(parent, geo, material, pos = [0, 0, 0], rot = [0, 0, 0], scale = [1, 1, 1]) {
        const m = new THREE.Mesh(geo, material);
        m.position.set(pos[0], pos[1], pos[2]);
        m.rotation.set(rot[0], rot[1], rot[2]);
        m.scale.set(scale[0], scale[1], scale[2]);
        m.castShadow = true;
        m.receiveShadow = true;
        parent.add(m);
        return m;
    }

    function makeLogoBadge(radius = 0.12) {
        const canvas = document.createElement('canvas');
        canvas.width = 128;
        canvas.height = 128;
        const ctx = canvas.getContext('2d');
        ctx.fillStyle = '#E53935';
        ctx.beginPath();
        ctx.arc(64, 64, 60, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = '#FFFFFF';
        ctx.lineWidth = 8;
        ctx.stroke();
        ctx.fillStyle = '#FFFFFF';
        ctx.font = 'bold 78px Arial, sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('d', 64, 68);
        const tex = new THREE.CanvasTexture(canvas);
        return new THREE.MeshBasicMaterial({ map: tex, transparent: true });
    }

    function makeHeadbandTexture(labelText) {
        const canvas = document.createElement('canvas');
        canvas.width = 512;
        canvas.height = 96;
        const ctx = canvas.getContext('2d');
        ctx.fillStyle = '#FFFFFF';
        ctx.fillRect(0, 0, 512, 96);

        // Red 'd' circle in center
        ctx.fillStyle = '#E53935';
        ctx.beginPath();
        ctx.arc(256, 48, 28, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = '#FFFFFF';
        ctx.font = 'bold 38px Arial, sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('d', 256, 50);

        // Japanese-style side characters
        ctx.fillStyle = '#1E293B';
        ctx.font = 'bold 34px sans-serif';
        ctx.fillText(labelText[0] || '鮫', 195, 50);
        ctx.fillText(labelText[1] || '坊', 317, 50);

        const tex = new THREE.CanvasTexture(canvas);
        return new THREE.MeshStandardMaterial({ map: tex, roughness: 0.5 });
    }

    // =========================================================================
    // 1. RYUHI — Crimson Dragon/Lion-Dance Hooded Bird
    // =========================================================================
    function buildRyuhi() {
        const g = new THREE.Group();
        const mCrimson = mat(0xC82348, 0.35);
        const mDarkRed = mat(0x8E1432, 0.4);
        const mPink = mat(0xF48FB1, 0.4);
        const mWhite = mat(0xFFFFFF, 0.3);
        const mGold = mat(0xF5A623, 0.3);
        const mPurple = mat(0x9C88D9, 0.35);
        const mIceBlue = mat(0xDCE8FA, 0.4);
        const mDarkBlue = mat(0x0B1D51, 0.2);

        // Torso (crimson suit)
        addMesh(g, new THREE.SphereGeometry(0.68, 28, 28), mCrimson, [0, 0.72, 0], [0, 0, 0], [1, 1.05, 0.92]);
        // Pink ribbed belly
        addMesh(g, new THREE.SphereGeometry(0.46, 24, 24), mPink, [0, 0.68, 0.34], [0, 0, 0], [0.9, 1.0, 0.55]);
        // 'd' logo badge on belly
        addMesh(g, new THREE.CircleGeometry(0.11, 24), makeLogoBadge(), [0, 0.75, 0.60]);

        // Head (crimson hood)
        addMesh(g, new THREE.SphereGeometry(0.66, 28, 28), mCrimson, [0, 1.48, 0], [0, 0, 0], [1.05, 0.98, 0.98]);
        // White inner face
        addMesh(g, new THREE.SphereGeometry(0.48, 24, 24), mWhite, [0, 1.38, 0.28], [0, 0, 0], [1.0, 0.88, 0.7]);

        // Inner face: eyes, yellow cheeks, orange beak
        addMesh(g, new THREE.SphereGeometry(0.065, 16, 16), mDarkBlue, [-0.17, 1.43, 0.58], [0, 0, 0], [0.85, 1.2, 0.6]);
        addMesh(g, new THREE.SphereGeometry(0.065, 16, 16), mDarkBlue, [0.17, 1.43, 0.58], [0, 0, 0], [0.85, 1.2, 0.6]);
        addMesh(g, new THREE.SphereGeometry(0.02, 8, 8), mWhite, [-0.15, 1.46, 0.62]);
        addMesh(g, new THREE.SphereGeometry(0.02, 8, 8), mWhite, [0.19, 1.46, 0.62]);
        // Yellow cheeks
        addMesh(g, new THREE.SphereGeometry(0.11, 16, 16), mGold, [-0.30, 1.28, 0.50], [0, 0, 0], [1, 0.9, 0.45]);
        addMesh(g, new THREE.SphereGeometry(0.11, 16, 16), mGold, [0.30, 1.28, 0.50], [0, 0, 0], [1, 0.9, 0.45]);
        // Beak
        addMesh(g, new THREE.ConeGeometry(0.11, 0.18, 16), mGold, [0, 1.33, 0.64], [Math.PI / 2, 0, 0]);

        // Dragon hood details: purple snout, big hood eyes, fluffy eyebrows, gold horns & whiskers
        addMesh(g, new THREE.SphereGeometry(0.16, 18, 18), mPurple, [0, 1.66, 0.56], [0, 0, 0], [1.35, 0.75, 0.75]);
        // Big hood eyes
        addMesh(g, new THREE.SphereGeometry(0.16, 18, 18), mDarkBlue, [-0.28, 1.78, 0.46], [0, 0, 0], [1, 1, 0.65]);
        addMesh(g, new THREE.SphereGeometry(0.16, 18, 18), mDarkBlue, [0.28, 1.78, 0.46], [0, 0, 0], [1, 1, 0.65]);
        addMesh(g, new THREE.SphereGeometry(0.055, 10, 10), mWhite, [-0.25, 1.81, 0.56]);
        addMesh(g, new THREE.SphereGeometry(0.055, 10, 10), mWhite, [0.31, 1.81, 0.56]);
        // Fluffy eyebrows
        addMesh(g, new THREE.SphereGeometry(0.13, 14, 14), mIceBlue, [-0.32, 1.93, 0.44], [0, 0, 0.3], [1.4, 0.7, 0.7]);
        addMesh(g, new THREE.SphereGeometry(0.13, 14, 14), mIceBlue, [0.32, 1.93, 0.44], [0, 0, -0.3], [1.4, 0.7, 0.7]);
        // Gold horns
        addMesh(g, new THREE.ConeGeometry(0.09, 0.32, 14), mGold, [-0.42, 2.08, 0.12], [0, 0, 0.4]);
        addMesh(g, new THREE.ConeGeometry(0.09, 0.32, 14), mGold, [0.42, 2.08, 0.12], [0, 0, -0.4]);
        // Gold whiskers
        addMesh(g, new THREE.TorusGeometry(0.14, 0.045, 10, 18, Math.PI * 1.1), mGold, [-0.52, 1.62, 0.35], [0, 0, 2.5]);
        addMesh(g, new THREE.TorusGeometry(0.14, 0.045, 10, 18, Math.PI * 1.1), mGold, [0.52, 1.62, 0.35], [0, Math.PI, 2.5]);
        // Forehead spots
        addMesh(g, new THREE.SphereGeometry(0.05, 10, 10), mDarkRed, [0, 2.08, 0.35]);
        addMesh(g, new THREE.SphereGeometry(0.04, 10, 10), mDarkRed, [-0.14, 2.04, 0.36]);
        addMesh(g, new THREE.SphereGeometry(0.04, 10, 10), mDarkRed, [0.14, 2.04, 0.36]);

        // Arms (left waving, right down)
        addMesh(g, capsuleGeo(0.13, 0.32, 14), mCrimson, [-0.72, 1.02, 0.05], [0, 0, 0.85]);
        addMesh(g, new THREE.SphereGeometry(0.14, 14, 14), mWhite, [-0.90, 1.18, 0.06]);
        addMesh(g, capsuleGeo(0.13, 0.32, 14), mCrimson, [0.70, 0.72, 0.05], [0, 0, -0.4]);
        addMesh(g, new THREE.SphereGeometry(0.14, 14, 14), mWhite, [0.78, 0.52, 0.06]);

        // Feet & tail
        addMesh(g, new THREE.SphereGeometry(0.16, 14, 14), mGold, [-0.26, 0.10, 0.14], [0, 0, 0], [1.1, 0.55, 1.3]);
        addMesh(g, new THREE.SphereGeometry(0.16, 14, 14), mGold, [0.26, 0.10, 0.14], [0, 0, 0], [1.1, 0.55, 1.3]);
        addMesh(g, new THREE.ConeGeometry(0.15, 0.38, 14), mCrimson, [0, 0.42, -0.62], [-1.1, 0, 0]);
        addMesh(g, new THREE.SphereGeometry(0.10, 10, 10), mGold, [0, 0.34, -0.80]);

        return g;
    }

    // =========================================================================
    // 2. MILKY — White Cat/Tiger with Purple Dreadlocks & Gold Rings
    // =========================================================================
    function buildMilky() {
        const g = new THREE.Group();
        const mWhite = mat(0xFFFFFF, 0.35);
        const mPurple = mat(0x8E67D6, 0.4);
        const mDarkPurple = mat(0x2E1F47, 0.4);
        const mLav = mat(0xD8CEF2, 0.45);
        const mGold = mat(0xF5A623, 0.25, 0.2);
        const mPink = mat(0xE0607E, 0.35);

        // Torso
        addMesh(g, new THREE.SphereGeometry(0.62, 26, 26), mWhite, [0, 0.68, 0], [0, 0, 0], [1, 1.02, 0.9]);
        // Lavender belly patch
        addMesh(g, new THREE.SphereGeometry(0.40, 20, 20), mLav, [0, 0.72, 0.32], [0, 0, 0], [0.85, 0.95, 0.5]);
        // Purple shorts + gold rope belt
        addMesh(g, new THREE.CylinderGeometry(0.56, 0.52, 0.32, 24), mDarkPurple, [0, 0.42, 0]);
        addMesh(g, new THREE.TorusGeometry(0.56, 0.075, 12, 28), mGold, [0, 0.56, 0], [Math.PI / 2, 0, 0]);
        // Belt knot
        addMesh(g, new THREE.SphereGeometry(0.10, 12, 12), mGold, [0, 0.55, 0.57]);

        // Head
        addMesh(g, new THREE.SphereGeometry(0.60, 28, 28), mWhite, [0, 1.46, 0], [0, 0, 0], [1.08, 0.95, 0.95]);
        // Cat ears
        addMesh(g, new THREE.ConeGeometry(0.20, 0.35, 16), mDarkPurple, [-0.42, 1.94, 0.02], [0, 0, 0.35]);
        addMesh(g, new THREE.ConeGeometry(0.20, 0.35, 16), mDarkPurple, [0.42, 1.94, 0.02], [0, 0, -0.35]);

        // Eyes, nose, mouth
        addMesh(g, new THREE.SphereGeometry(0.08, 14, 14), mGold, [-0.21, 1.48, 0.53]);
        addMesh(g, new THREE.SphereGeometry(0.08, 14, 14), mGold, [0.21, 1.48, 0.53]);
        addMesh(g, new THREE.SphereGeometry(0.045, 10, 10), mDarkPurple, [-0.21, 1.48, 0.59]);
        addMesh(g, new THREE.SphereGeometry(0.045, 10, 10), mDarkPurple, [0.21, 1.48, 0.59]);
        addMesh(g, new THREE.SphereGeometry(0.055, 12, 12), mDarkPurple, [0, 1.40, 0.59], [0, 0, 0], [1.2, 0.85, 0.7]);
        addMesh(g, new THREE.SphereGeometry(0.07, 12, 12), mPink, [0, 1.29, 0.56], [0, 0, 0], [1.1, 0.8, 0.5]);

        // Purple dreadlocks + gold rings around head
        const dreadAngles = [-1.1, -0.75, -0.4, -0.05, 0.3, 0.65, 1.0, 2.3, 2.7, 3.1, 3.5, 3.9];
        dreadAngles.forEach((ang, idx) => {
            const dx = Math.sin(ang) * 0.54;
            const dz = Math.cos(ang) * 0.42 - 0.14;
            const dy = 1.62 + (idx % 2 === 0 ? 0.14 : 0.04);
            addMesh(g, capsuleGeo(0.095, 0.46, 12), mPurple, [dx, dy, dz], [0.25, 0, -ang * 0.45]);
            if (idx % 2 === 0) {
                addMesh(g, new THREE.TorusGeometry(0.105, 0.028, 8, 16), mGold, [dx * 1.05, dy - 0.08, dz * 1.05], [Math.PI / 2, 0, 0]);
            }
        });
        // Top dreadlock cluster
        addMesh(g, capsuleGeo(0.10, 0.40, 12), mPurple, [-0.12, 2.02, 0.05], [0.3, 0, 0.25]);
        addMesh(g, capsuleGeo(0.10, 0.42, 12), mPurple, [0.12, 2.02, 0.05], [0.3, 0, -0.25]);

        // Arms (left raised waving with purple sleeve)
        addMesh(g, capsuleGeo(0.13, 0.32, 14), mDarkPurple, [-0.66, 0.98, 0.05], [0, 0, 0.8]);
        addMesh(g, new THREE.SphereGeometry(0.15, 14, 14), mWhite, [-0.84, 1.16, 0.06]);
        addMesh(g, new THREE.SphereGeometry(0.06, 10, 10), mPurple, [-0.84, 1.16, 0.19]);
        addMesh(g, capsuleGeo(0.13, 0.30, 14), mWhite, [0.64, 0.68, 0.05], [0, 0, -0.35]);

        // Feet & striped tail
        addMesh(g, new THREE.SphereGeometry(0.16, 14, 14), mWhite, [-0.25, 0.12, 0.12], [0, 0, 0], [1, 0.6, 1.25]);
        addMesh(g, new THREE.SphereGeometry(0.16, 14, 14), mWhite, [0.25, 0.12, 0.12], [0, 0, 0], [1, 0.6, 1.25]);
        addMesh(g, capsuleGeo(0.10, 0.48, 12), mDarkPurple, [0.32, 0.50, -0.58], [-0.9, 0.4, 0]);

        return g;
    }

    // =========================================================================
    // 3. MATO — Light-Blue Horned Alien in Space Haori
    // =========================================================================
    function buildMato() {
        const g = new THREE.Group();
        const mSkyBlue = mat(0xBCE3F7, 0.35);
        const mYellow = mat(0xFFE042, 0.35);
        const mPink = mat(0xFF6B8B, 0.4);
        const mNavy = mat(0x1E293B, 0.25);
        const mHaori = mat(0x3A2652, 0.45);
        const mRed = mat(0xE84A5F, 0.4);
        const mWhite = mat(0xFFFFFF, 0.4);
        const mBrown = mat(0x6D4C41, 0.5);

        // Torso (striped shirt + dark purple haori + space skirt)
        addMesh(g, new THREE.CylinderGeometry(0.48, 0.52, 0.62, 24), mRed, [0, 0.68, 0]);
        addMesh(g, new THREE.CylinderGeometry(0.49, 0.50, 0.12, 24), mWhite, [0, 0.78, 0]);
        addMesh(g, new THREE.CylinderGeometry(0.50, 0.51, 0.12, 24), mWhite, [0, 0.60, 0]);
        // Haori jacket (open front)
        addMesh(g, new THREE.CylinderGeometry(0.54, 0.58, 0.56, 24, 1, false, 0.45, Math.PI * 1.72), mHaori, [0, 0.72, -0.02]);
        // Space skirt/shorts
        addMesh(g, new THREE.CylinderGeometry(0.54, 0.60, 0.34, 24), mHaori, [0, 0.38, 0]);
        // Belt
        addMesh(g, new THREE.TorusGeometry(0.52, 0.055, 10, 24), mat(0x5C336E, 0.4), [0, 0.53, 0], [Math.PI / 2, 0, 0]);

        // Head
        addMesh(g, new THREE.SphereGeometry(0.64, 28, 28), mSkyBlue, [0, 1.48, 0], [0, 0, 0], [1.1, 0.96, 0.95]);
        // Curved horns
        addMesh(g, capsuleGeo(0.11, 0.24, 12), mSkyBlue, [-0.46, 2.02, 0], [0, 0, 0.35]);
        addMesh(g, capsuleGeo(0.11, 0.24, 12), mSkyBlue, [0.46, 2.02, 0], [0, 0, -0.35]);
        // Yellow face mask
        addMesh(g, new THREE.SphereGeometry(0.42, 22, 22), mYellow, [0, 1.46, 0.34], [0, 0, 0], [1.18, 0.85, 0.52]);
        // Happy eyes
        addMesh(g, capsuleGeo(0.045, 0.08, 10), mNavy, [-0.14, 1.48, 0.57]);
        addMesh(g, capsuleGeo(0.045, 0.08, 10), mNavy, [0.14, 1.48, 0.57]);
        // Pink cheeks
        addMesh(g, new THREE.SphereGeometry(0.12, 14, 14), mPink, [-0.40, 1.26, 0.44], [0, 0, 0], [1, 0.9, 0.5]);
        addMesh(g, new THREE.SphereGeometry(0.12, 14, 14), mPink, [0.40, 1.26, 0.44], [0, 0, 0], [1, 0.9, 0.5]);

        // Arms (haori sleeves + light blue hands)
        addMesh(g, new THREE.CylinderGeometry(0.14, 0.18, 0.38, 14), mHaori, [-0.68, 0.95, 0.04], [0, 0, 0.85]);
        addMesh(g, new THREE.SphereGeometry(0.12, 12, 12), mSkyBlue, [-0.88, 1.10, 0.04]);
        addMesh(g, new THREE.CylinderGeometry(0.14, 0.18, 0.38, 14), mHaori, [0.68, 0.72, 0.04], [0, 0, -0.45]);
        addMesh(g, new THREE.SphereGeometry(0.12, 12, 12), mSkyBlue, [0.78, 0.54, 0.04]);

        // Sandals
        addMesh(g, new THREE.BoxGeometry(0.26, 0.10, 0.36), mBrown, [-0.25, 0.06, 0.08]);
        addMesh(g, new THREE.BoxGeometry(0.26, 0.10, 0.36), mBrown, [0.25, 0.06, 0.08]);

        return g;
    }

    // =========================================================================
    // 4. SURO — Dark Blue Shark in Happi Coat & Headband
    // =========================================================================
    function buildSuro() {
        const g = new THREE.Group();
        const mShark = mat(0x2D4554, 0.35);
        const mCoat = mat(0x1F323E, 0.45);
        const mWhite = mat(0xFFFFFF, 0.35);
        const mOrange = mat(0xE85D22, 0.4);
        const mNavy = mat(0x0F172A, 0.2);
        const mRed = mat(0xD32F2F, 0.4);
        const mWood = mat(0x795548, 0.55);

        // Torso + white belly
        addMesh(g, new THREE.SphereGeometry(0.60, 24, 24), mShark, [0, 0.70, 0], [0, 0, 0], [1, 1.05, 0.9]);
        addMesh(g, new THREE.SphereGeometry(0.46, 20, 20), mWhite, [0, 0.70, 0.28], [0, 0, 0], [0.85, 0.98, 0.6]);
        // Happi coat (open front)
        addMesh(g, new THREE.CylinderGeometry(0.58, 0.64, 0.62, 24, 1, false, 0.42, Math.PI * 1.74), mCoat, [0, 0.68, -0.02]);
        // Orange belt
        addMesh(g, new THREE.TorusGeometry(0.56, 0.06, 10, 24), mOrange, [0, 0.50, 0], [Math.PI / 2, 0, 0]);
        addMesh(g, new THREE.SphereGeometry(0.085, 10, 10), mOrange, [0, 0.49, 0.57]);

        // Head
        addMesh(g, new THREE.SphereGeometry(0.62, 28, 28), mShark, [0, 1.46, 0], [0, 0, 0], [1.08, 0.96, 0.98]);
        // Shark dorsal fin on top
        addMesh(g, new THREE.ConeGeometry(0.22, 0.48, 16), mShark, [0, 2.12, -0.08], [-0.25, 0, 0]);
        // White lower jaw
        addMesh(g, new THREE.SphereGeometry(0.48, 22, 22), mWhite, [0, 1.32, 0.26], [0, 0, 0], [1.05, 0.72, 0.75]);
        // Wide grin
        addMesh(g, new THREE.SphereGeometry(0.30, 16, 16), mNavy, [0, 1.35, 0.44], [0, 0, 0], [1.15, 0.48, 0.45]);
        addMesh(g, new THREE.SphereGeometry(0.14, 12, 12), mRed, [0, 1.28, 0.52], [0, 0, 0], [1.1, 0.5, 0.4]);
        // Eyes
        addMesh(g, new THREE.SphereGeometry(0.075, 14, 14), mNavy, [-0.26, 1.54, 0.54]);
        addMesh(g, new THREE.SphereGeometry(0.075, 14, 14), mNavy, [0.26, 1.54, 0.54]);
        addMesh(g, new THREE.SphereGeometry(0.025, 8, 8), mWhite, [-0.24, 1.57, 0.60]);
        addMesh(g, new THREE.SphereGeometry(0.025, 8, 8), mWhite, [0.28, 1.57, 0.60]);

        // White headband
        addMesh(g, new THREE.CylinderGeometry(0.63, 0.65, 0.20, 28, 1, true), makeHeadbandTexture('鮫坊'), [0, 1.74, 0.02], [0.1, 0, 0]);

        // Arms
        addMesh(g, new THREE.CylinderGeometry(0.14, 0.18, 0.38, 14), mCoat, [-0.68, 0.96, 0.04], [0, 0, 0.85]);
        addMesh(g, new THREE.SphereGeometry(0.13, 12, 12), mShark, [-0.88, 1.12, 0.04]);
        addMesh(g, new THREE.CylinderGeometry(0.14, 0.18, 0.38, 14), mCoat, [0.68, 0.70, 0.04], [0, 0, -0.4]);
        addMesh(g, new THREE.SphereGeometry(0.13, 12, 12), mShark, [0.78, 0.52, 0.04]);

        // Geta sandals
        addMesh(g, new THREE.BoxGeometry(0.28, 0.12, 0.38), mWood, [-0.26, 0.06, 0.08]);
        addMesh(g, new THREE.BoxGeometry(0.28, 0.12, 0.38), mWood, [0.26, 0.06, 0.08]);

        return g;
    }

    // =========================================================================
    // 5. BOYO — Olive-Green Crocodile in Happi Coat & Headband
    // =========================================================================
    function buildBoyo() {
        const g = new THREE.Group();
        const mCroc = mat(0x4D6026, 0.4);
        const mCoat = mat(0x3D4D1E, 0.45);
        const mWhite = mat(0xFFFFFF, 0.35);
        const mOrange = mat(0xE85D22, 0.4);
        const mNavy = mat(0x0F172A, 0.2);
        const mRed = mat(0xD32F2F, 0.4);
        const mWood = mat(0x795548, 0.55);

        // Torso + white belly
        addMesh(g, new THREE.SphereGeometry(0.60, 24, 24), mCroc, [0, 0.70, 0], [0, 0, 0], [1, 1.05, 0.9]);
        addMesh(g, new THREE.SphereGeometry(0.46, 20, 20), mWhite, [0, 0.70, 0.28], [0, 0, 0], [0.85, 0.98, 0.6]);
        // Happi coat
        addMesh(g, new THREE.CylinderGeometry(0.58, 0.64, 0.62, 24, 1, false, 0.42, Math.PI * 1.74), mCoat, [0, 0.68, -0.02]);
        // Orange belt
        addMesh(g, new THREE.TorusGeometry(0.56, 0.06, 10, 24), mOrange, [0, 0.50, 0], [Math.PI / 2, 0, 0]);
        addMesh(g, new THREE.SphereGeometry(0.085, 10, 10), mOrange, [0, 0.49, 0.57]);

        // Head + croc snout
        addMesh(g, new THREE.SphereGeometry(0.60, 28, 28), mCroc, [0, 1.46, 0], [0, 0, 0], [1.06, 0.96, 1.0]);
        addMesh(g, new THREE.SphereGeometry(0.38, 20, 20), mCroc, [0, 1.42, 0.44], [0, 0, 0], [1.15, 0.65, 0.85]);
        // Happy open mouth
        addMesh(g, new THREE.SphereGeometry(0.28, 16, 16), mNavy, [0, 1.32, 0.48], [0, 0, 0], [1.1, 0.52, 0.45]);
        addMesh(g, new THREE.SphereGeometry(0.14, 12, 12), mRed, [0, 1.26, 0.56], [0, 0, 0], [1.1, 0.5, 0.4]);
        // Eyes
        addMesh(g, new THREE.SphereGeometry(0.075, 14, 14), mNavy, [-0.24, 1.56, 0.52]);
        addMesh(g, new THREE.SphereGeometry(0.075, 14, 14), mNavy, [0.24, 1.56, 0.52]);
        addMesh(g, new THREE.SphereGeometry(0.025, 8, 8), mWhite, [-0.22, 1.59, 0.58]);
        addMesh(g, new THREE.SphereGeometry(0.025, 8, 8), mWhite, [0.26, 1.59, 0.58]);

        // White headband
        addMesh(g, new THREE.CylinderGeometry(0.61, 0.63, 0.20, 28, 1, true), makeHeadbandTexture('ボヨ'), [0, 1.74, 0.02], [0.1, 0, 0]);

        // Raised cheering arms
        addMesh(g, new THREE.CylinderGeometry(0.14, 0.18, 0.38, 14), mCoat, [-0.66, 0.98, 0.04], [0, 0, 0.95]);
        addMesh(g, new THREE.SphereGeometry(0.13, 12, 12), mCroc, [-0.86, 1.15, 0.04]);
        addMesh(g, new THREE.CylinderGeometry(0.14, 0.18, 0.38, 14), mCoat, [0.66, 0.98, 0.04], [0, 0, -0.95]);
        addMesh(g, new THREE.SphereGeometry(0.13, 12, 12), mCroc, [0.86, 1.15, 0.04]);

        // Tail + Geta sandals
        addMesh(g, new THREE.ConeGeometry(0.20, 0.55, 14), mCroc, [0, 0.38, -0.68], [-1.25, 0, 0]);
        addMesh(g, new THREE.BoxGeometry(0.28, 0.12, 0.38), mWood, [-0.26, 0.06, 0.08]);
        addMesh(g, new THREE.BoxGeometry(0.28, 0.12, 0.38), mWood, [0.26, 0.06, 0.08]);

        return g;
    }

    function createMascotModel(mascotId) {
        const id = (mascotId || '').toLowerCase();
        switch (id) {
            case 'ryuhi': return buildRyuhi();
            case 'milky': return buildMilky();
            case 'mato':  return buildMato();
            case 'suro':  return buildSuro();
            case 'boyo':  return buildBoyo();
            default:      return buildRyuhi();
        }
    }

    global.MASCOT_IDS = MASCOT_IDS;
    global.MASCOT_META = MASCOT_META;
    global.createMascotModel = createMascotModel;
})(window);
