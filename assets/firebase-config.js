// Only the public browser identifiers from the dedicated L2S Firebase project belong here.
// firebaseConfig must supply apiKey, authDomain, projectId, messagingSenderId and appId.
// Keep disabled until the organizer has verified the cloud services and opened registration.
window.l2sRegistration = Object.freeze({
    enabled: false,
    selfHosted: true,
    SUBMISSIONS_ENABLED: false,
    firebaseConfig: null,
    recaptchaEnterpriseSiteKey: ""
});
