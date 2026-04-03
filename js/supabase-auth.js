/* ═══════════════════════════════════════════════════════
   STYLE BUFFER — Supabase Authentication Module
   ═══════════════════════════════════════════════════════
   
   ⚠️ REPLACE THESE WITH YOUR REAL SUPABASE CREDENTIALS:
   1. Go to https://supabase.com → Your Project → Settings → API
   2. Copy the "Project URL" and "anon public" key
   3. Replace the values below
   ═══════════════════════════════════════════════════════ */

const SUPABASE_URL = 'https://jueeqcgxsyvuqmrjovkr.supabase.co';
const SUPABASE_ANON_KEY = 'sb_publishable_7MlEAzw48deUxRoeu4H1mg_M7OBIdqc';

// Initialize Supabase client
const _supabase = supabase.createClient(SUPABASE_URL, SUPABASE_ANON_KEY);

/* ─── Auth Helper Functions ─── */

const TrendAuth = {
  /**
   * Sign up with email & password
   * @param {string} email 
   * @param {string} password 
   * @param {string} fullName 
   * @returns {Promise<{data, error}>}
   */
  async signUp(email, password, fullName) {
    const { data, error } = await _supabase.auth.signUp({
      email,
      password,
      options: {
        data: {
          full_name: fullName,
          avatar_url: null
        }
      }
    });
    return { data, error };
  },

  /**
   * Sign in with email & password
   * @param {string} email 
   * @param {string} password 
   * @returns {Promise<{data, error}>}
   */
  async signIn(email, password) {
    const { data, error } = await _supabase.auth.signInWithPassword({
      email,
      password
    });
    return { data, error };
  },

  /**
   * Sign in with Google OAuth
   * @returns {Promise<{data, error}>}
   */
  async signInWithGoogle() {
    const { data, error } = await _supabase.auth.signInWithOAuth({
      provider: 'google',
      options: {
        redirectTo: window.location.origin + '/index.html'
      }
    });
    return { data, error };
  },

  /**
   * Sign in with Apple OAuth
   * @returns {Promise<{data, error}>}
   */
  async signInWithApple() {
    const { data, error } = await _supabase.auth.signInWithOAuth({
      provider: 'apple',
      options: {
        redirectTo: window.location.origin + '/index.html'
      }
    });
    return { data, error };
  },

  /**
   * Send password reset email
   * @param {string} email 
   * @returns {Promise<{data, error}>}
   */
  async resetPassword(email) {
    const { data, error } = await _supabase.auth.resetPasswordForEmail(email, {
      redirectTo: window.location.origin + '/auth.html?mode=reset'
    });
    return { data, error };
  },

  /**
   * Update password (after reset)
   * @param {string} newPassword 
   * @returns {Promise<{data, error}>}
   */
  async updatePassword(newPassword) {
    const { data, error } = await _supabase.auth.updateUser({
      password: newPassword
    });
    return { data, error };
  },

  /**
   * Sign out
   * @returns {Promise<{error}>}
   */
  async signOut() {
    const { error } = await _supabase.auth.signOut();
    return { error };
  },

  /**
   * Get current session
   * @returns {Promise<{data: {session}, error}>}
   */
  async getSession() {
    const { data, error } = await _supabase.auth.getSession();
    return { data, error };
  },

  /**
   * Get current user
   * @returns {Promise<{data: {user}, error}>}
   */
  async getUser() {
    const { data, error } = await _supabase.auth.getUser();
    return { data, error };
  },

  /**
   * Listen for auth state changes
   * @param {Function} callback - (event, session) => void
   * @returns {object} subscription
   */
  onAuthStateChange(callback) {
    return _supabase.auth.onAuthStateChange(callback);
  },

  /**
   * Get user display info
   * @param {object} user - Supabase user object
   * @returns {{name: string, email: string, initial: string, avatar: string|null}}
   */
  getUserInfo(user) {
    if (!user) return null;
    const meta = user.user_metadata || {};
    const name = meta.full_name || meta.name || user.email?.split('@')[0] || 'User';
    const email = user.email || '';
    const initial = name.charAt(0).toUpperCase();
    const avatar = meta.avatar_url || null;
    return { name, email, initial, avatar };
  }
};

/* ─── Navbar Auth State UI ─── */

/**
 * Updates the navbar account icon to reflect auth state.
 * Shows user avatar/initial when logged in, user icon when not.
 */
async function updateNavAuthState() {
  const { data } = await TrendAuth.getSession();
  const session = data?.session;
  const user = session?.user;

  // Find all nav-action links that point to auth.html (account icons)
  document.querySelectorAll('.nav-action[aria-label="Account"], .nav-auth-action').forEach(el => {
    if (user) {
      const info = TrendAuth.getUserInfo(user);
      el.classList.add('nav-auth-action');
      el.removeAttribute('href');
      el.style.cursor = 'pointer';

      if (info.avatar) {
        el.innerHTML = `<img src="${info.avatar}" alt="${info.name}" class="nav-user-avatar" />`;
      } else {
        el.innerHTML = `<span class="nav-user-initial">${info.initial}</span>`;
      }

      // Remove any existing dropdown
      el.querySelector('.nav-user-dropdown')?.remove();

      // Create dropdown
      const dropdown = document.createElement('div');
      dropdown.className = 'nav-user-dropdown';
      dropdown.innerHTML = `
        <div class="nav-user-header">
          <div class="nav-user-avatar-lg">${info.avatar ? `<img src="${info.avatar}" alt="" />` : info.initial}</div>
          <div>
            <div class="nav-user-name">${info.name}</div>
            <div class="nav-user-email">${info.email}</div>
          </div>
        </div>
        <div class="nav-user-divider"></div>
        <button class="nav-user-menu-item" id="navLogoutBtn">
          <i class="fa-solid fa-right-from-bracket"></i> Sign Out
        </button>
      `;
      el.appendChild(dropdown);

      // Toggle dropdown
      el.onclick = (e) => {
        e.preventDefault();
        e.stopPropagation();
        dropdown.classList.toggle('open');
      };

      // Sign out handler
      dropdown.querySelector('#navLogoutBtn').addEventListener('click', async (e) => {
        e.stopPropagation();
        const { error } = await TrendAuth.signOut();
        if (!error) {
          if (typeof showToast === 'function') showToast('Signed out successfully', 'success');
          setTimeout(() => window.location.href = 'index.html', 800);
        }
      });

    } else {
      // Not logged in — restore default
      el.classList.remove('nav-auth-action');
      el.setAttribute('href', 'auth.html');
      el.style.cursor = '';
      el.innerHTML = '<i class="fa-regular fa-user"></i>';
      el.onclick = null;
    }
  });

  // Close dropdown when clicking outside
  document.addEventListener('click', () => {
    document.querySelectorAll('.nav-user-dropdown.open').forEach(d => d.classList.remove('open'));
  });
}

// Listen for auth changes globally
TrendAuth.onAuthStateChange((event, session) => {
  updateNavAuthState();
});
