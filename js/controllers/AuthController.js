export default class AuthController {
  constructor(authModel, loginView, registerView) {
    this.authModel = authModel;
    this.loginView = loginView;
    this.registerView = registerView;
  }

  render(route) {
    return route === "register" ? this.registerView.render() : this.loginView.render();
  }

  bindEvents(root, onAuthChange) {
    const loginForm = root.querySelector("#login-form");
    const registerForm = root.querySelector("#register-form");
    const note = root.querySelector("#firebase-note");
    if (note && !this.authModel.isConfigured) {
      note.textContent = "Firebase setup required: add your project keys in js/firebase-config.js and enable Email/Password sign-in.";
    }

    loginForm?.addEventListener("submit", async (event) => {
      event.preventDefault();
      const form = new FormData(loginForm);
      this.showMessage(root, "Signing in…");
      try {
        await this.authModel.login(form.get("email"), form.get("password"));
        onAuthChange();
        window.location.hash = "#home";
      } catch (error) {
        this.showMessage(root, this.friendlyError(error));
      }
    });

    registerForm?.addEventListener("submit", async (event) => {
      event.preventDefault();
      const form = new FormData(registerForm);
      this.showMessage(root, "Creating your account…");
      try {
        await this.authModel.register(form.get("firstName"), form.get("lastName"), form.get("email"), form.get("password"));
        onAuthChange();
        window.location.hash = "#home";
      } catch (error) {
        this.showMessage(root, this.friendlyError(error));
      }
    });
  }

  showMessage(root, message) {
    const target = root.querySelector("#form-message");
    if (target) target.textContent = message;
  }

  friendlyError(error) {
    const messages = {
      "auth/email-already-in-use": "That email already has an account. Try signing in.",
      "auth/invalid-email": "Enter a valid email address.",
      "auth/weak-password": "Choose a password with at least 6 characters.",
      "auth/invalid-credential": "Email or password is incorrect.",
      "auth/network-request-failed": "Network issue. Check your connection and try again."
    };
    return messages[error.code] || error.message || "Something went wrong. Please try again.";
  }
}