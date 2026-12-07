export default class LoginView {
  render() {
    return `<section class="auth-page"><div class="auth-panel"><p class="eyebrow">WELCOME BACK</p><h1>Good to see <em>you.</em></h1><p class="auth-intro">Sign in to your Keurig account.</p>
      <form id="login-form" class="auth-form"><label>Email address<input type="email" name="email" placeholder="you@example.com" required autocomplete="email"></label><label>Password<input type="password" name="password" placeholder="Enter your password" required autocomplete="current-password"></label><p class="form-message" id="form-message" role="alert"></p><button class="button button-dark full-width" type="submit">SIGN IN <span>→</span></button></form>
      <p class="auth-switch">New to Keurig? <a href="#register">Create an account</a></p>
      <p class="firebase-note" id="firebase-note"></p></div><div class="auth-art"><img src="images/hero-coffee.svg" alt="Coffee maker illustration"><p>MAKE ROOM FOR A<br><em>BETTER MORNING.</em></p></div></section>`;
  }
}