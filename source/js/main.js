(() => {
  // Theme switch
  const body = document.body;
  const lamp = document.getElementById("mode");
  if (lamp) {
    const setButtonText = (theme) => {
      lamp.textContent = theme === 'dark' ? 'Light' : 'Dark';
    };

    const toggleTheme = () => {
      const isDark = document.documentElement.classList.toggle("dark");
      const newTheme = isDark ? "dark" : "light";
      localStorage.setItem("theme", newTheme);
      setButtonText(newTheme);
    };

    lamp.addEventListener("click", toggleTheme);

    // Set initial text
    setButtonText(localStorage.getItem("theme"));
  }


})();

