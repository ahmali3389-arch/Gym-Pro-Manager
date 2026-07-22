/* ================================================================
   🏋️ GYM MANAGEMENT SYSTEM - MAIN JAVASCRIPT
   📅 Version: 2.0 (Fixed)
   📁 File: script.js
   ================================================================ */

// ================================================================
// 🔵 القسم 1: بداية الملف - تنفيذ الكود بعد تحميل الصفحة
// ================================================================
document.addEventListener('DOMContentLoaded', function() {

    // ================================================================
    // 🔵 القسم 2: معالج تسجيل الدخول (LOGIN HANDLER)
    // ================================================================
    const loginForm = document.getElementById('loginForm');
    if (loginForm) {
        loginForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            const email = document.getElementById('loginEmail').value.trim();
            const password = document.getElementById('loginPassword').value.trim();
            
            if (email === '' || password === '') {
                alert('⚠️ Please fill in all fields.');
                return;
            }
            
            const validEmail = 'admin@gym.com';
            const validPassword = 'password123';
            
            if (email === validEmail && password === validPassword) {
                window.location.href = 'index.html';
            } else {
                alert('❌ Invalid email or password. Please try again.\n\nDemo credentials:\nEmail: admin@gym.com\nPassword: password123');
                document.getElementById('loginEmail').focus();
                document.getElementById('loginEmail').select();
            }
        });

        // زر إعادة تعيين
        const resetBtn = document.querySelector('#loginForm button[type="reset"]');
        if (resetBtn) {
            resetBtn.addEventListener('click', function(e) {
                e.preventDefault();
                document.getElementById('loginEmail').value = '';
                document.getElementById('loginPassword').value = '';
                document.getElementById('loginEmail').focus();
            });
        }

        // الضغط على Enter في حقل كلمة المرور
        document.getElementById('loginPassword').addEventListener('keypress', function(e) {
            if (e.key === 'Enter') {
                loginForm.dispatchEvent(new Event('submit'));
            }
        });
    }

    // ================================================================
    // 🔵 القسم 3: تبديل القائمة الجانبية (SIDEBAR TOGGLE)
    // ================================================================
    const menuToggle = document.getElementById('menuToggle');
    const sidebar = document.getElementById('sidebar');

    if (menuToggle && sidebar) {
        menuToggle.addEventListener('click', function(e) {
            e.stopPropagation();
            sidebar.classList.toggle('open');
        });

        // إغلاق القائمة عند النقر خارجها
        document.addEventListener('click', function(e) {
            if (sidebar.classList.contains('open') && 
                !sidebar.contains(e.target) && 
                e.target !== menuToggle) {
                sidebar.classList.remove('open');
            }
        });
    }

    // ================================================================
    // 🔵 القسم 4: تمييز الصفحة الحالية في القائمة الجانبية
    // ================================================================
    const currentPath = window.location.pathname.split('/').pop() || 'index.html';
    const navLinks = document.querySelectorAll('.sidebar-nav a');
    navLinks.forEach(link => {
        const href = link.getAttribute('href');
        if (href === currentPath) {
            link.classList.add('active');
        } else {
            link.classList.remove('active');
        }
    });

    // ================================================================
    // 🔵 القسم 5: العدادات المتحركة (ANIMATED COUNTERS)
    // ================================================================
    function animateCounters() {
        const counters = document.querySelectorAll('.stat-number[data-count]');
        counters.forEach(counter => {
            const target = parseInt(counter.getAttribute('data-count'), 10);
            const isCurrency = target > 1000 && target % 10 === 0;
            let current = 0;
            const increment = Math.ceil(target / 60);
            const timer = setInterval(() => {
                current += increment;
                if (current >= target) {
                    current = target;
                    clearInterval(timer);
                }
                if (isCurrency) {
                    counter.textContent = '$' + current.toLocaleString();
                } else {
                    counter.textContent = current.toLocaleString();
                }
            }, 25);
        });
    }

    if (document.querySelector('.stat-number[data-count]')) {
        animateCounters();
    }

    // ================================================================
    // 🔵 القسم 6: الرسم البياني التجريبي (DUMMY CHART)
    // ================================================================
    const chartCanvas = document.getElementById('dummyChart');
    if (chartCanvas) {
        const ctx = chartCanvas.getContext('2d');
        const w = chartCanvas.width;
        const h = chartCanvas.height;
        ctx.clearRect(0, 0, w, h);

        ctx.fillStyle = '#1E1E1E';
        ctx.fillRect(0, 0, w, h);

        const data = [30, 45, 38, 60, 55, 72, 68, 85, 78, 95, 88, 110];
        const padding = 30;
        const chartW = w - padding * 2;
        const chartH = h - padding * 2;
        const maxVal = Math.max(...data);

        ctx.strokeStyle = '#333';
        ctx.lineWidth = 0.5;
        for (let i = 0; i < 5; i++) {
            const y = padding + (chartH / 5) * i;
            ctx.beginPath();
            ctx.moveTo(padding, y);
            ctx.lineTo(w - padding, y);
            ctx.stroke();
        }

        ctx.beginPath();
        ctx.strokeStyle = '#00C853';
        ctx.lineWidth = 3;
        ctx.shadowColor = '#00C853';
        ctx.shadowBlur = 8;

        data.forEach((val, index) => {
            const x = padding + (index / (data.length - 1)) * chartW;
            const y = padding + chartH - (val / maxVal) * chartH;
            if (index === 0) {
                ctx.moveTo(x, y);
            } else {
                ctx.lineTo(x, y);
            }
        });
        ctx.stroke();

        const lastX = padding + ((data.length - 1) / (data.length - 1)) * chartW;
        const firstX = padding;
        ctx.lineTo(lastX, padding + chartH);
        ctx.lineTo(firstX, padding + chartH);
        ctx.closePath();
        ctx.fillStyle = 'rgba(0, 200, 83, 0.15)';
        ctx.fill();

        data.forEach((val, index) => {
            const x = padding + (index / (data.length - 1)) * chartW;
            const y = padding + chartH - (val / maxVal) * chartH;
            ctx.beginPath();
            ctx.arc(x, y, 5, 0, Math.PI * 2);
            ctx.fillStyle = '#00C853';
            ctx.shadowBlur = 10;
            ctx.fill();
        });
        ctx.shadowBlur = 0;
    }

    // ================================================================
    // 🔵 القسم 7: جدول الأعضاء (MEMBERS TABLE)
    // ================================================================
    function renderMembers(filter = 'all', search = '') {
        const tbody = document.getElementById('membersTableBody');
        if (!tbody) return;

        const dummyMembers = [
            { id: 1, name: 'John Doe', age: 28, phone: '555-0101', sub: 'Monthly', start: '2026-01-15', end: '2026-02-15', status: 'Active' },
            { id: 2, name: 'Jane Smith', age: 34, phone: '555-0102', sub: 'Yearly', start: '2025-12-01', end: '2026-12-01', status: 'Active' },
            { id: 3, name: 'Mike Johnson', age: 22, phone: '555-0103', sub: 'Quarterly', start: '2026-01-01', end: '2026-04-01', status: 'Active' },
            { id: 4, name: 'Emily Davis', age: 29, phone: '555-0104', sub: 'Monthly', start: '2025-11-10', end: '2025-12-10', status: 'Expired' },
            { id: 5, name: 'Chris Brown', age: 41, phone: '555-0105', sub: 'Yearly', start: '2025-06-15', end: '2026-06-15', status: 'Active' },
            { id: 6, name: 'Anna Wilson', age: 26, phone: '555-0106', sub: 'Monthly', start: '2026-01-20', end: '2026-02-20', status: 'Active' },
            { id: 7, name: 'Robert Taylor', age: 33, phone: '555-0107', sub: 'Quarterly', start: '2025-10-01', end: '2026-01-01', status: 'Expired' },
            { id: 8, name: 'Lisa White', age: 27, phone: '555-0108', sub: 'Yearly', start: '2025-09-01', end: '2026-09-01', status: 'Active' },
        ];

        let filtered = dummyMembers;
        if (filter !== 'all') {
            filtered = filtered.filter(m => m.status.toLowerCase() === filter);
        }
        if (search.trim() !== '') {
            const s = search.toLowerCase().trim();
            filtered = filtered.filter(m => 
                m.name.toLowerCase().includes(s) || 
                m.sub.toLowerCase().includes(s) ||
                m.phone.includes(s)
            );
        }

        if (filtered.length === 0) {
            tbody.innerHTML = `<tr><td colspan="9" style="text-align:center;padding:2rem;color:var(--text-gray);">No members found</td></tr>`;
            return;
        }

        tbody.innerHTML = filtered.map(m => `
            <tr>
                <td>#${m.id}</td>
                <td>${m.name}</td>
                <td>${m.age}</td>
                <td>${m.phone}</td>
                <td>${m.sub}</td>
                <td>${m.start}</td>
                <td>${m.end}</td>
                <td><span class="status-badge ${m.status === 'Active' ? '' : 'expired'}">${m.status}</span></td>
                <td>
                    <button class="action-btn edit" data-id="${m.id}">✏️</button>
                    <button class="action-btn delete" data-id="${m.id}">🗑️</button>
                </td>
            </tr>
        `).join('');

        tbody.querySelectorAll('.delete').forEach(btn => {
            btn.addEventListener('click', function() {
                if (confirm('Are you sure you want to delete this member?')) {
                    const row = this.closest('tr');
                    row.style.transition = '0.3s';
                    row.style.opacity = '0';
                    setTimeout(() => row.remove(), 300);
                }
            });
        });

        tbody.querySelectorAll('.edit').forEach(btn => {
            btn.addEventListener('click', function() {
                alert('✏️ Edit member #' + this.dataset.id + ' (demo)');
            });
        });
    }

    // البحث والتصفية في الأعضاء
    const memberSearch = document.getElementById('memberSearch');
    const filterMember = document.getElementById('filterMember');
    if (memberSearch && filterMember) {
        renderMembers('all', '');
        memberSearch.addEventListener('input', function() {
            renderMembers(filterMember.value, this.value);
        });
        filterMember.addEventListener('change', function() {
            renderMembers(this.value, memberSearch.value);
        });
    }

    const addMemberBtn = document.getElementById('addMemberBtn');
    if (addMemberBtn) {
        addMemberBtn.addEventListener('click', function() {
            alert('➕ Add new member form (demo)');
        });
    }

    // ================================================================
    // 🔵 القسم 8: جدول المدربين (TRAINERS TABLE) - تم الإصلاح
    // ================================================================
    function renderTrainers(search = '') {
        const tbody = document.getElementById('trainersTableBody');
        if (!tbody) return;

        const dummyTrainers = [
            { name: 'Mike Ross', specialty: 'Strength Training', exp: 8, salary: 3200, phone: '555-0201', email: 'mike@gym.com', icon: '🏋️' },
            { name: 'Sarah Lee', specialty: 'Yoga & Pilates', exp: 6, salary: 2800, phone: '555-0202', email: 'sarah@gym.com', icon: '🧘' },
            { name: 'David Kim', specialty: 'Cardio & HIIT', exp: 10, salary: 3500, phone: '555-0203', email: 'david@gym.com', icon: '🏃' },
            { name: 'Emily Park', specialty: 'Nutrition & Wellness', exp: 4, salary: 2500, phone: '555-0204', email: 'emily@gym.com', icon: '🥗' },
            { name: 'James Brown', specialty: 'Boxing & MMA', exp: 12, salary: 4000, phone: '555-0205', email: 'james@gym.com', icon: '🥊' },
        ];

        let filtered = dummyTrainers;
        if (search.trim() !== '') {
            const s = search.toLowerCase().trim();
            filtered = filtered.filter(t => 
                t.name.toLowerCase().includes(s) || 
                t.specialty.toLowerCase().includes(s) ||
                t.phone.includes(s) ||
                t.email.toLowerCase().includes(s)
            );
        }

        if (filtered.length === 0) {
            tbody.innerHTML = `<tr><td colspan="8" style="text-align:center;padding:2rem;color:var(--text-gray);">No trainers found</td></tr>`;
            return;
        }

        const colors = ['#00C853', '#00BCD4', '#FF9800', '#E91E63', '#9C27B0'];

        tbody.innerHTML = filtered.map((t, idx) => {
            const color = colors[idx % colors.length];
            return `
            <tr>
                <td>
                    <div class="trainer-avatar" style="
                        width: 44px;
                        height: 44px;
                        border-radius: 50%;
                        background: ${color}22;
                        display: flex;
                        align-items: center;
                        justify-content: center;
                        font-size: 1.5rem;
                        border: 2px solid ${color};
                        transition: transform 0.3s ease;
                        flex-shrink: 0;
                    ">
                        ${t.icon}
                    </div>
                </td>
                <td><strong>${t.name}</strong></td>
                <td>${t.specialty}</td>
                <td>${t.exp} yrs</td>
                <td>$${t.salary}</td>
                <td>${t.phone}</td>
                <td style="font-size:0.85rem;color:var(--text-gray);">${t.email}</td>
                <td>
                    <button class="action-btn edit" data-name="${t.name}">✏️</button>
                    <button class="action-btn delete" data-name="${t.name}">🗑️</button>
                </td>
            </tr>
        `}).join('');

        tbody.querySelectorAll('.delete').forEach(btn => {
            btn.addEventListener('click', function() {
                const name = this.dataset.name;
                if (confirm(`Are you sure you want to delete trainer "${name}"?`)) {
                    const row = this.closest('tr');
                    row.style.transition = '0.3s';
                    row.style.opacity = '0';
                    setTimeout(() => row.remove(), 300);
                }
            });
        });

        tbody.querySelectorAll('.edit').forEach(btn => {
            btn.addEventListener('click', function() {
                alert(`✏️ Edit trainer "${this.dataset.name}" (demo)`);
            });
        });
    }

    const trainerSearch = document.getElementById('trainerSearch');
    if (trainerSearch) {
        renderTrainers('');
        trainerSearch.addEventListener('input', function() {
            renderTrainers(this.value);
        });
    }

    const addTrainerBtn = document.getElementById('addTrainerBtn');
    if (addTrainerBtn) {
        addTrainerBtn.addEventListener('click', function() {
            alert('➕ Add new trainer (demo)');
        });
    }

    // ================================================================
    // 🔵 القسم 9: جدول الاشتراكات (SUBSCRIPTIONS TABLE)
    // ================================================================
    function renderSubscriptions(filter = 'all', search = '') {
        const tbody = document.getElementById('subTableBody');
        if (!tbody) return;

        const dummySubs = [
            { member: 'John Doe', type: 'Monthly', price: 49, days: 30, status: 'Active' },
            { member: 'Jane Smith', type: 'Yearly', price: 499, days: 365, status: 'Active' },
            { member: 'Mike Johnson', type: 'Quarterly', price: 129, days: 90, status: 'Active' },
            { member: 'Emily Davis', type: 'Monthly', price: 49, days: 30, status: 'Expired' },
            { member: 'Chris Brown', type: 'Yearly', price: 499, days: 365, status: 'Active' },
            { member: 'Anna Wilson', type: 'Monthly', price: 49, days: 30, status: 'Active' },
            { member: 'Robert Taylor', type: 'Quarterly', price: 129, days: 90, status: 'Expired' },
            { member: 'Lisa White', type: 'Yearly', price: 499, days: 365, status: 'Active' },
        ];

        let filtered = dummySubs;
        if (filter !== 'all') {
            filtered = filtered.filter(s => s.type.toLowerCase() === filter);
        }
        if (search.trim() !== '') {
            const s = search.toLowerCase().trim();
            filtered = filtered.filter(sub => 
                sub.member.toLowerCase().includes(s) || 
                sub.type.toLowerCase().includes(s)
            );
        }

        if (filtered.length === 0) {
            tbody.innerHTML = `<tr><td colspan="6" style="text-align:center;padding:2rem;color:var(--text-gray);">No subscriptions found</td></tr>`;
            return;
        }

        tbody.innerHTML = filtered.map(s => `
            <tr>
                <td>${s.member}</td>
                <td>${s.type}</td>
                <td>$${s.price}</td>
                <td>${s.days}</td>
                <td><span class="status-badge ${s.status === 'Active' ? '' : 'expired'}">${s.status}</span></td>
                <td>
                    <button class="action-btn edit" data-member="${s.member}">✏️</button>
                    <button class="action-btn delete" data-member="${s.member}">🗑️</button>
                </td>
            </tr>
        `).join('');

        tbody.querySelectorAll('.delete').forEach(btn => {
            btn.addEventListener('click', function() {
                const member = this.dataset.member;
                if (confirm(`Delete subscription for "${member}"?`)) {
                    const row = this.closest('tr');
                    row.style.transition = '0.3s';
                    row.style.opacity = '0';
                    setTimeout(() => row.remove(), 300);
                }
            });
        });

        tbody.querySelectorAll('.edit').forEach(btn => {
            btn.addEventListener('click', function() {
                alert(`✏️ Edit subscription for "${this.dataset.member}" (demo)`);
            });
        });
    }

    const subSearch = document.getElementById('subSearch');
    const filterSub = document.getElementById('filterSub');
    if (subSearch && filterSub) {
        renderSubscriptions('all', '');
        subSearch.addEventListener('input', function() {
            renderSubscriptions(filterSub.value, this.value);
        });
        filterSub.addEventListener('change', function() {
            renderSubscriptions(this.value, subSearch.value);
        });
    }

    // ================================================================
    // 🔵 القسم 10: التمرير السلس (SMOOTH SCROLL)
    // ================================================================
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                e.preventDefault();
                target.scrollIntoView({ behavior: 'smooth', block: 'start' });
            }
        });
    });

    // ================================================================
    // 🔵 القسم 11: تأكيد تسجيل الخروج (LOGOUT CONFIRMATION)
    // ================================================================
    document.querySelectorAll('.logout-link').forEach(link => {
        link.addEventListener('click', function(e) {
            const confirmLogout = confirm('Are you sure you want to logout?');
            if (!confirmLogout) {
                e.preventDefault();
            }
        });
    });

    // ================================================================
    // 🔵 القسم 12: نهاية الملف - رسالة تأكيد
    // ================================================================
    console.log('✅ Gym Management System loaded successfully.');

// ================================================================
// 🔵 نهاية الدالة DOMContentLoaded
// ================================================================
});