import { createStore } from 'vuex';

function generateShortCode() {
  return Math.random().toString(36).substring(2, 8);
}

function saveToLocalStorage(links) {
  localStorage.setItem('shortened-links', JSON.stringify(links));
}

function loadFromLocalStorage() {
  const saved = localStorage.getItem('shortened-links');
  return saved ? JSON.parse(saved) : [];
}

export default createStore({
  state: {
    links: loadFromLocalStorage(),
    currentShortUrl: null,
    loading: false,
    error: null,
  },

  getters: {
    totalClicks: (state) => {
      return state.links.reduce((sum, link) => sum + link.clicks, 0);
    },
    topLinks: (state) => {
      return [...state.links].sort((a, b) => b.clicks - a.clicks).slice(0, 5);
    },
  },

  mutations: {
    ADD_LINK(state, { originalUrl, shortCode }) {
      const newLink = {
        id: Date.now(),
        originalUrl,
        shortCode,
        shortUrl: `https://short.link/${shortCode}`,
        clicks: 0,
        createdAt: new Date().toISOString(),
      };
      state.links.unshift(newLink);
      state.currentShortUrl = newLink.shortUrl;
      saveToLocalStorage(state.links);
    },

    INCREMENT_CLICK(state, shortCode) {
      const link = state.links.find(l => l.shortCode === shortCode);
      if (link) {
        link.clicks++;
        saveToLocalStorage(state.links);
      }
    },

    SET_LOADING(state, status) {
      state.loading = status;
    },

    SET_ERROR(state, error) {
      state.error = error;
    },

    CLEAR_ERROR(state) {
      state.error = null;
    },

    DELETE_LINK(state, id) {
      state.links = state.links.filter(l => l.id !== id);
      saveToLocalStorage(state.links);
    },
  },

  actions: {
    async shortenUrl({ commit, state }, originalUrl) {
      if (!originalUrl.trim()) {
        commit('SET_ERROR', 'Please enter a URL');
        return;
      }

      if (!originalUrl.startsWith('http')) {
        originalUrl = 'https://' + originalUrl;
      }

      commit('SET_LOADING', true);
      commit('CLEAR_ERROR');

      try {
        await new Promise(resolve => setTimeout(resolve, 800));
        const shortCode = generateShortCode();
        commit('ADD_LINK', { originalUrl, shortCode });
      } catch (error) {
        commit('SET_ERROR', 'Failed to shorten URL. Please try again.');
      } finally {
        commit('SET_LOADING', false);
      }
    },

    trackClick({ commit }, shortCode) {
      commit('INCREMENT_CLICK', shortCode);
    },

    deleteLink({ commit }, id) {
      commit('DELETE_LINK', id);
    },
  },
});