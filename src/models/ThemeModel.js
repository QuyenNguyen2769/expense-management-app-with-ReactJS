const THEMES = [
  { id: 'simple_orange', name: 'Simple orange', color: '#ff8c00', lightColor: '#fff5e6' },
  { id: 'garden_green', name: 'Garden green', color: '#2ecc71', lightColor: '#eafaf1' },
  { id: 'sky_blue', name: 'Sky blue', color: '#3498db', lightColor: '#ebf5fb' },
  { id: 'summer_blue', name: 'Summer blue', color: '#00a8ff', lightColor: '#e6f7ff' },
  { id: 'shine_red', name: 'Shine red', color: '#e74c3c', lightColor: '#fdedec' },
  { id: 'royal_purple', name: 'Royal purple', color: '#9b59b6', lightColor: '#f5eef8' },
  { id: 'sakura_pink', name: 'Sakura pink', color: '#fd79a8', lightColor: '#fff0f6' },
  { id: 'mint_fresh', name: 'Mint fresh', color: '#55efc4', lightColor: '#e6fffb' },
  { id: 'midnight_blue', name: 'Midnight blue', color: '#2c3e50', lightColor: '#eaeded' },
  { id: 'sunshine_yellow', name: 'Sunshine yellow', color: '#f1c40f', lightColor: '#fef9e7' }
];

class ThemeModel {
  constructor() {
    this.selectedThemeId = localStorage.getItem('selected_theme') || 'simple_orange';
    this.applyTheme(this.getCurrentTheme().color, this.getCurrentTheme().lightColor);
  }

  getThemes() {
    return THEMES;
  }

  getCurrentTheme() {
    return THEMES.find(t => t.id === this.selectedThemeId) || THEMES[0];
  }

  setTheme(themeId) {
    this.selectedThemeId = themeId;
    localStorage.setItem('selected_theme', themeId);
    const theme = this.getCurrentTheme();
    this.applyTheme(theme.color, theme.lightColor);
  }

  applyTheme(color, lightColor) {
    document.documentElement.style.setProperty('--primary-color', color);
    document.documentElement.style.setProperty('--primary-light', lightColor);
  }
}

export default new ThemeModel();
