// Wait for DOM to load
document.addEventListener("DOMContentLoaded", () => {
  // Update static content
  document.getElementById("userName").textContent = profileData.name;
  document.getElementById("userBio").textContent = profileData.bio;

  // Update avatar
  const avatarImg = document.getElementById("avatarImage");
  avatarImg.src = profileData.avatar.src;
  avatarImg.alt = profileData.avatar.alt;

  // Generate social links using map
  const socialLinksContainer = document.getElementById("socialLinks");
  socialLinksContainer.innerHTML = profileData.socialLinks
    .map(
      (link) => `
    <li>
      <a 
        href="${link.url}" 
        class="social-link" 
        target="_blank" 
        rel="noopener noreferrer"
        data-testid="test-user-social-${link.network}"
      >
        <span aria-hidden="true">${link.icon}</span>
        ${link.label}
      </a>
    </li>
  `
    )
    .join("");

  // Generate hobbies list using map
  const hobbiesList = document.getElementById("hobbiesList");
  hobbiesList.innerHTML = profileData.hobbies
    .map(
      (hobby) => `
    <li>${hobby}</li>
  `
    )
    .join("");

  // Generate dislikes list using map
  const dislikesList = document.getElementById("dislikesList");
  dislikesList.innerHTML = profileData.dislikes
    .map(
      (dislike) => `
    <li>${dislike}</li>
  `
    )
    .join("");

  // Update time immediately and every second
  updateTime();
  setInterval(updateTime, 1000);
});

// Update current time in milliseconds
function updateTime() {
  const now = Date.now();
  const timeElement = document.getElementById("currentTime");
  const readableElement = document.getElementById("readableTime");

  // Required format for tests (milliseconds)
  timeElement.textContent = now;

  // Format readable time
  const date = new Date(now);
  readableElement.textContent = date.toLocaleString();
}
