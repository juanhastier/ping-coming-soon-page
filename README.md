# Frontend Mentor - Ping coming soon page solution

This is a solution to the [Ping coming soon page challenge on Frontend Mentor](https://www.frontendmentor.io/challenges/ping-single-column-coming-soon-page-5cadd051fec04111f7b848da). Frontend Mentor challenges help you improve your coding skills by building realistic projects. 

## Table of contents

- [Frontend Mentor - Ping coming soon page solution](#frontend-mentor---ping-coming-soon-page-solution)
  - [Table of contents](#table-of-contents)
  - [Overview](#overview)
    - [The challenge](#the-challenge)
    - [Screenshot](#screenshot)
    - [Links](#links)
  - [My process](#my-process)
    - [Built with](#built-with)
    - [What I learned](#what-i-learned)
    - [Continued development](#continued-development)
    - [Useful resources](#useful-resources)
    - [AI Collaboration](#ai-collaboration)
  - [Author](#author)
  - [Acknowledgments](#acknowledgments)

## Overview

### The challenge

Users should be able to:

- View the optimal layout for the site depending on their device's screen size
- See hover states for all interactive elements on the page
- Submit their email address using an `input` field
- Receive an error message when the `form` is submitted if:
	- The `input` field is empty. The message for this error should say *"Whoops! It looks like you forgot to add your email"*
	- The email address is not formatted correctly (i.e. a correct email address should have this structure: `name@host.tld`). The message for this error should say *"Please provide a valid email address"*

### Screenshot

![Desktop](./desktop-screenshot.png)
![Mobile](./mobile-screenshot.png)

### Links

- Solution URL: [GitHub](https://github.com/juanhastier/ping-coming-soon-page)
- Live Site URL: [Intro component with signup form](https://juanhastier.github.io/ping-coming-soon-page)

## My process

### Built with

- Semantic HTML5 markup
- CSS custom properties
- Flexbox
- Mobile-first workflow
- CSS Transitions
- BEM architecture
- Semantic UI
- Accessibility
- From validation

### What I learned

This project was a great opportunity to practice and solidify key frontend development skills.

**Responsive design strategy:**  
I used a mobile-first approach with a base `font-size` of 10px on the `html` element and scaled it up using media queries (`14px`, `20px`, `14px` on desktop). This allowed me to control spacing and typography proportionally across devices while keeping the code maintainable.

```css
html { font-size: 10px; }

@media (min-width: 480px) { html { font-size: 14px; } }
@media (min-width: 720px) { html { font-size: 20px; } }
@media (min-width: 1024px) { html { font-size: 14px; } }
```

**Form validation and accessibility:**  
I implemented client-side email validation with a regex pattern, showing error messages only on submit (as required by the challenge). I added ARIA attributes like `aria-invalid`, `aria-describedby`, and `aria-live="polite"` to make the error announcements accessible for screen readers. The error state is visually highlighted with a red border and a custom error message.

```js
inputEmail.setAttribute('aria-invalid', !!error);
inputEmail.classList.toggle('form__input--error', !!error);
errorSpan.textContent = error;
```

**CSS interactivity:**  
I added smooth transitions to the social media icons, including a hover effect that changes the background and text color. I also implemented focus styles on form inputs and buttons using `outline` and `outline-offset` to improve keyboard navigation.

**Modern CSS features:**  
I experimented with the `:has()` pseudo-class to adjust the form layout when an error occurs. Although support is still limited, it was a great learning experience to explore modern CSS selectors.

```css
.form:has(input.form__input--error) {
  gap: 2rem;
  margin-bottom: 4.3rem;
}
```

**Key takeaway:**  
Consistency is more important than complexity. Using a solid base (`rem` units, CSS variables, and a clear structure) made it easier to adapt the design to different screen sizes and maintain the code over time.

### Continued development

I want to keep improving my frontend skills by focusing on the following areas:

**JavaScript patterns:**  
I feel comfortable with DOM manipulation and basic validation, but I'd like to explore more advanced patterns like form state management without libraries, and practice building more interactive components (modals, tabs, carousels).

**CSS architecture:**  
This project confirmed that using `rem` units and scaling `html font-size` is a solid strategy for responsive design. However, I want to experiment more with CSS variables and learn how to structure larger projects using methodologies like BEM and Atomic Design.

**Accessibility:**  
I'm proud of the ARIA implementation in this project, but I want to go deeper: testing with real screen readers (NVDA, VoiceOver), managing focus correctly in dynamic components, and understanding WCAG success criteria at a deeper level.

**JavaScript frameworks:**  
As a next step, I plan to start learning React to build more dynamic and component-based user interfaces. I'm excited about the ecosystem and the patterns it encourages (components, props, state).

**Testing:**  
I want to learn how to write unit tests for my JavaScript code (using Jest or Vitest) to ensure reliability and catch errors early, especially in form validation logic.

### Useful resources

- [MDN Web Docs](https://developer.mozilla.org/) - I really enjoyed studying on MDN, and I will continue to use it in the future.
- [CSS Tricks: CSS Flexbox Layout Guide](https://css-tricks.com/snippets/css/a-guide-to-flexbox/) - This is an amazing article which helped me finally understand flexbox layout. I'd recommend it to anyone still learning this concept.
- [CSS Tricks: CSS Grid Layout Guide](https://css-tricks.com/complete-guide-css-grid-layout/) - This is an amazing article which helped me finally understand grid layout. I'd recommend it to anyone still learning this concept.

### AI Collaboration

I used **DeepSeek** during this project to:

- Brainstorm responsive strategies (scaling `html font-size` vs using `clamp()`).
- Debug accessibility issues (`aria-describedby`, `aria-live` placement).
- Review my HTML/CSS structure (BEM, variables, semantics).

**What worked well:**  
The AI was great for clarifying concepts and catching small errors.

**What didn't work well:**  
Some suggestions were too generic or didn't fit the specific design; I had to adapt them manually.

**Overall:**  
AI is a valuable pair programming tool when used critically.

## Author

- Frontend Mentor - [@juanhastier](https://www.frontendmentor.io/profile/juanhastier)

## Acknowledgments

- **Frontend Mentor** – for providing the challenge, design files, and the platform to practice.
- **DeepSeek (AI assistant)** – for helping me brainstorm solutions, debug issues, review my code, and learn modern CSS features like `:has()`.
- **MDN Web Docs** – for clear documentation on ARIA attributes (`aria-invalid`, `aria-describedby`, `aria-live`), form validation, and CSS selectors.
- **Google Fonts** – for the Libre Franklin typeface used in the design.
- **FontAwesome** – for the social media icons.
- **The Frontend Mentor community** – for inspiration and feedback on similar solutions.
