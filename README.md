# Hexo Theme Kotori

Kotori is a clean, minimalist, and responsive Hexo theme designed for personal blogs. It focuses on readability and a pleasant browsing experience, offering a simple yet elegant design.

## Features

*   **Clean & Minimalist Design:** A distraction-free layout to highlight your content.
*   **Responsive:** Optimized for various screen sizes, from mobile to desktop.
*   **Dark/Light Mode:** Supports theme switching based on user preference, with a toggle for a comfortable reading experience day or night.
*   **Powered by Tailwind CSS:** Modern and highly customizable styling.

## Technologies Used

*   **Hexo:** A fast, simple & powerful blog framework.
*   **Tailwind CSS:** A utility-first CSS framework for rapidly building custom designs.
*   **EJS:** Embedded JavaScript templating for dynamic content.

## Installation

1.  **Clone the theme:**
    ```bash
    cd themes
    git clone https://github.com/your-username/hexo-theme-kotori.git kotori
    ```
    (Note: Replace `https://github.com/your-username/hexo-theme-kotori.git` with the actual repository URL if it's different.)

2.  **Enable the theme:**
    Edit your main Hexo `_config.yml` file and set the `theme` variable to `kotori`:
    ```yaml
    theme: kotori
    ```

3.  **Install dependencies:**
    Navigate to the theme directory and install the necessary npm packages:
    ```bash
    cd themes/kotori
    npm install
    ```

4.  **Generate static files:**
    ```bash
    hexo clean
    hexo generate
    hexo server
    ```
    You should now see your blog running with the Kotori theme.

## Configuration

Kotori theme can be configured via the `_config.yml` file located in the theme's root directory (`themes/kotori/_config.yml`).

*(Further configuration options will be detailed here, such as avatar, social links, menu items, etc. - To be added based on theme's actual configurable options.)*

## Demo

Experience the Kotori theme live: [https://wcac.page](https://wcac.page)
