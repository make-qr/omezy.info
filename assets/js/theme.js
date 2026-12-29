/* Light/dark theme for every page. Light is the default until the visitor picks dark. Load in <head> so the page never flashes the wrong theme. */
(function () {
    const KEY = 'omezyTheme';
    const root = document.documentElement;

    function saved() {
        try {
            const value = localStorage.getItem(KEY);
            return value === 'dark' || value === 'light' ? value : null;
        } catch (err) {
            return null;
        }
    }

    function label() {
        document.querySelector('meta[name="theme-color"]')
            ?.setAttribute('content', root.classList.contains('dark') ? '#0D2150' : '#FFFFFF');
        const text = root.classList.contains('dark') ? 'Switch to light mode' : 'Switch to dark mode';
        document.querySelectorAll('.theme-toggle').forEach((button) => {
            button.setAttribute('aria-label', text);
            button.title = text;
        });
    }

    function apply() {
        root.classList.toggle('dark', saved() === 'dark');
        label();
    }

    apply();
    window.addEventListener('storage', (event) => {
        if (event.key === KEY) apply();
    });

    document.addEventListener('DOMContentLoaded', () => {
        label();
        document.querySelectorAll('.theme-toggle').forEach((button) => {
            button.addEventListener('click', () => {
                const dark = root.classList.toggle('dark');
                try {
                    localStorage.setItem(KEY, dark ? 'dark' : 'light');
                } catch (err) { /* private mode: the choice lasts for this page only */ }
                label();
            });
        });
    });
})();
