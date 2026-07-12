function generateId() {
  return Date.now().toString(36) + Math.random().toString(36).substr(2);
}

function formatDate(date) {
  const d = new Date(date);
  const year = d.getFullYear();
  const month = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

function formatCurrency(amount) {
  return new Intl.NumberFormat('zh-CN', {
    style: 'currency',
    currency: 'CNY',
    minimumFractionDigits: 0
  }).format(amount * 10000);
}

function getStatusText(status) {
  const statusMap = {
    'pending': '待审批',
    'approved': '已通过',
    'rejected': '已拒绝',
    'matched': '已匹配'
  };
  return statusMap[status] || status;
}

function getStatusClass(status) {
  const classMap = {
    'pending': 'bg-yellow-100 text-yellow-800',
    'approved': 'bg-green-100 text-green-800',
    'rejected': 'bg-red-100 text-red-800',
    'matched': 'bg-blue-100 text-blue-800'
  };
  return classMap[status] || 'bg-gray-100 text-gray-800';
}

function navigateTo(url) {
  window.location.href = url;
}

function showToast(message, type = 'success') {
  const toast = document.createElement('div');
  const bgColor = type === 'success' ? 'bg-green-500' : type === 'error' ? 'bg-red-500' : 'bg-yellow-500';
  toast.className = `fixed top-4 right-4 ${bgColor} text-white px-6 py-3 rounded-lg shadow-lg z-50 transform translate-x-full transition-transform duration-300`;
  toast.textContent = message;
  document.body.appendChild(toast);
  setTimeout(() => {
    toast.classList.remove('translate-x-full');
  }, 100);
  setTimeout(() => {
    toast.classList.add('translate-x-full');
    setTimeout(() => toast.remove(), 300);
  }, 2500);
}

function toggleMobileMenu() {
  const mobileMenu = document.getElementById('mobile-menu');
  if (mobileMenu) {
    mobileMenu.classList.toggle('hidden');
  }
}

function initNavigation() {
  const currentPath = window.location.pathname.split('/').pop() || 'index.html';
  const navLinks = document.querySelectorAll('.nav-link');
  navLinks.forEach(link => {
    const href = link.getAttribute('href');
    if (href === currentPath) {
      link.classList.add('text-green-600', 'font-semibold');
    } else {
      link.classList.add('text-gray-600');
    }
  });
}

function isLoggedIn() {
  const user = getData('currentUser', null);
  return user && user.id;
}

function getCurrentUser() {
  return getData('currentUser', null);
}

function logout() {
  localStorage.removeItem('currentUser');
  showToast('已成功退出登录');
  setTimeout(() => {
    navigateTo('login.html');
  }, 1000);
}

function requireAuth(redirectTo = 'login.html') {
  if (!isLoggedIn()) {
    navigateTo(redirectTo);
  }
}

function requireRole(role) {
  if (!isLoggedIn()) {
    navigateTo('login.html');
    return false;
  }
  const user = getCurrentUser();
  if (user.role !== role) {
    showToast('您没有权限访问此页面', 'error');
    setTimeout(() => {
      navigateTo('index.html');
    }, 1500);
    return false;
  }
  return true;
}

function renderAuthStatus() {
  const authContainer = document.getElementById('auth-container');
  const mobileAuthLinks = document.getElementById('mobile-auth-links');
  if (!authContainer) return;

  const user = getCurrentUser();
  
  if (user) {
    authContainer.innerHTML = `
      <div class="hidden md:flex items-center gap-4">
        <div class="relative group">
          <button class="flex items-center gap-2 text-gray-600 hover:text-green-600 transition-colors">
            <div class="w-8 h-8 bg-gradient-to-br from-green-400 to-emerald-600 rounded-full flex items-center justify-center text-white text-sm font-bold">
              ${user.name ? user.name.charAt(0) : '用'}
            </div>
            <span class="text-sm font-medium">${user.name || user.username}</span>
            <i data-lucide="chevron-down" class="w-4 h-4"></i>
          </button>
          <div class="absolute right-0 top-full mt-2 w-48 bg-white rounded-xl shadow-lg border border-gray-100 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all z-50">
            <div class="py-2">
              <a href="profile.html" class="flex items-center gap-3 px-4 py-2 text-sm text-gray-700 hover:bg-green-50">
                <i data-lucide="user" class="w-4 h-4"></i>
                个人中心
              </a>
              ${user.role === 'admin' ? `
              <a href="admin.html" class="flex items-center gap-3 px-4 py-2 text-sm text-gray-700 hover:bg-green-50">
                <i data-lucide="shield" class="w-4 h-4"></i>
                管理后台
              </a>
              ` : ''}
              ${user.role === 'bank' ? `
              <a href="bank.html" class="flex items-center gap-3 px-4 py-2 text-sm text-gray-700 hover:bg-green-50">
                <i data-lucide="building-2" class="w-4 h-4"></i>
                银行中心
              </a>
              ` : ''}
              <div class="border-t border-gray-100 my-2"></div>
              <button onclick="logout()" class="w-full flex items-center gap-3 px-4 py-2 text-sm text-red-600 hover:bg-red-50">
                <i data-lucide="log-out" class="w-4 h-4"></i>
                退出登录
              </button>
            </div>
          </div>
        </div>
        <button class="btn-primary text-sm py-2 px-4">立即申请</button>
      </div>
      <div class="md:hidden flex items-center gap-2">
        <button class="flex items-center gap-2 text-gray-600">
          <div class="w-8 h-8 bg-gradient-to-br from-green-400 to-emerald-600 rounded-full flex items-center justify-center text-white text-sm font-bold">
            ${user.name ? user.name.charAt(0) : '用'}
          </div>
        </button>
      </div>
    `;
    
    if (mobileAuthLinks) {
      mobileAuthLinks.innerHTML = `
        <div class="flex items-center gap-2 px-3 py-2 text-gray-600">
          <div class="w-8 h-8 bg-gradient-to-br from-green-400 to-emerald-600 rounded-full flex items-center justify-center text-white text-sm font-bold mr-2">
            ${user.name ? user.name.charAt(0) : '用'}
          </div>
          <span class="text-sm font-medium">${user.name || user.username}</span>
        </div>
        <button onclick="logout()" class="px-3 py-2 text-sm text-red-600 hover:bg-red-50 rounded-lg">
          <i data-lucide="log-out" class="w-4 h-4 inline mr-1"></i>退出登录
        </button>
      `;
    }
  } else {
    authContainer.innerHTML = `
      <div class="hidden md:flex items-center gap-4">
        <a href="login.html" class="text-gray-600 hover:text-green-600 transition-colors">
          <i data-lucide="user" class="w-5 h-5"></i>
        </a>
        <a href="login.html" class="text-gray-600 hover:text-green-600 transition-colors font-medium">登录</a>
        <a href="register.html" class="btn-primary text-sm py-2 px-4">注册</a>
      </div>
      <div class="md:hidden flex items-center gap-2">
        <a href="login.html" class="text-gray-600 hover:text-green-600">
          <i data-lucide="user" class="w-5 h-5"></i>
        </a>
      </div>
    `;
    
    if (mobileAuthLinks) {
      mobileAuthLinks.innerHTML = `
        <a href="login.html" class="px-3 py-2 text-sm text-gray-600 hover:bg-green-50 hover:text-green-600 rounded-lg">
          <i data-lucide="log-in" class="w-4 h-4 inline mr-1"></i>登录
        </a>
        <a href="register.html" class="px-3 py-2 text-sm bg-green-500 text-white rounded-lg hover:bg-green-600">
          <i data-lucide="user-plus" class="w-4 h-4 inline mr-1"></i>注册
        </a>
      `;
    }
  }
  
  lucide.createIcons();
}

document.addEventListener('DOMContentLoaded', () => {
  initNavigation();
  renderAuthStatus();
});
