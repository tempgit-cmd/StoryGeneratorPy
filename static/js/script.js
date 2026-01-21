class StoryGenerator {
  constructor() {
    this.storyCount = 0;
    this.initializeElements();
    this.bindEvents();
    this.loadStoryCount();
  }

  initializeElements() {
    this.generateBtn = document.getElementById("generateBtn");
    this.generateCustomBtn = document.getElementById("generateCustomBtn");
    this.copyBtn = document.getElementById("copyBtn");
    this.loadingSpinner = document.getElementById("loadingSpinner");
    this.storyContainer = document.getElementById("storyContainer");
    this.storyText = document.getElementById("storyText");
    this.storyElements = document.getElementById("storyElements");
    this.notification = document.getElementById("notification");
    this.storyCountElement = document.getElementById("storyCount");

    // Story element displays
    this.characterElement = document.getElementById("character");
    this.settingElement = document.getElementById("setting");
    this.conflictElement = document.getElementById("conflict");
    this.resolutionElement = document.getElementById("resolution");
  }

  bindEvents() {
    this.generateBtn.addEventListener("click", () => this.generateStory());
    this.generateCustomBtn.addEventListener("click", () =>
      this.generateCustomStory(),
    );
    this.copyBtn.addEventListener("click", () => this.copyStory());

    // Add keyboard shortcuts
    document.addEventListener("keydown", (e) => {
      if (e.key === "Enter" && (e.ctrlKey || e.metaKey)) {
        this.generateStory();
      }
      if (e.key === "c" && (e.ctrlKey || e.metaKey) && e.shiftKey) {
        e.preventDefault();
        this.copyStory();
      }
    });
  }

  async generateStory() {
    this.showLoading();

    try {
      const response = await fetch("/api/generate-story");
      const data = await response.json();

      this.displayStory(data.story, data);
      this.incrementStoryCount();
    } catch (error) {
      console.error("Error generating story:", error);
      this.showError("Failed to generate story. Please try again.");
    }
  }

  async generateCustomStory() {
    this.showLoading();

    try {
      const response = await fetch("/api/generate-custom-story");
      const data = await response.json();

      this.displayStory(data.story, data.elements);
      this.incrementStoryCount();
    } catch (error) {
      console.error("Error generating custom story:", error);
      this.showError("Failed to generate story. Please try again.");
    }
  }

  showLoading() {
    this.loadingSpinner.classList.remove("hidden");
    this.storyContainer.classList.add("hidden");
    this.generateBtn.disabled = true;
    this.generateCustomBtn.disabled = true;
  }

  displayStory(story, elements) {
    this.hideLoading();

    // Animate story text appearance
    this.storyText.style.opacity = "0";
    this.storyText.textContent = story;

    // Show story container
    this.storyContainer.classList.remove("hidden");

    // Animate story text
    setTimeout(() => {
      this.storyText.style.transition = "opacity 1s ease-in";
      this.storyText.style.opacity = "1";
    }, 100);

    // Display story elements if available
    if (elements) {
      this.displayStoryElements(elements);
    }

    // Scroll to story
    this.storyContainer.scrollIntoView({
      behavior: "smooth",
      block: "center",
    });
  }

  displayStoryElements(elements) {
    this.characterElement.textContent = elements.character || "";
    this.settingElement.textContent = elements.setting || "";
    this.conflictElement.textContent = elements.conflict || "";
    this.resolutionElement.textContent = elements.resolution || "";

    this.storyElements.classList.remove("hidden");
  }

  hideLoading() {
    this.loadingSpinner.classList.add("hidden");
    this.generateBtn.disabled = false;
    this.generateCustomBtn.disabled = false;
  }

  async copyStory() {
    const storyText = this.storyText.textContent;

    if (!storyText) {
      this.showNotification("No story to copy!", "error");
      return;
    }

    try {
      await navigator.clipboard.writeText(storyText);
      this.showNotification("Story copied to clipboard!");

      // Add visual feedback to copy button
      const originalText = this.copyBtn.innerHTML;
      this.copyBtn.innerHTML = '<i class="fas fa-check"></i>';
      this.copyBtn.style.background =
        "linear-gradient(45deg, #27ae60, #2ecc71)";
      this.copyBtn.style.color = "#ffffff";

      setTimeout(() => {
        this.copyBtn.innerHTML = originalText;
        this.copyBtn.style.background =
          "linear-gradient(45deg, #4a90e2, #357abd)";
        this.copyBtn.style.color = "#ffffff";
      }, 1000);
    } catch (error) {
      console.error("Failed to copy story:", error);
      this.showNotification("Failed to copy story", "error");
    }
  }

  showNotification(message, type = "success") {
    const notification = this.notification;
    const icon =
      type === "success" ? "fas fa-check-circle" : "fas fa-exclamation-circle";
    const bgColor =
      type === "success"
        ? "linear-gradient(45deg, #27ae60, #2ecc71)"
        : "linear-gradient(45deg, #e74c3c, #c0392b)";

    notification.innerHTML = `
            <i class="${icon}"></i>
            <span>${message}</span>
        `;
    notification.style.background = bgColor;
    notification.style.border = "2px solid rgba(255, 255, 255, 0.3)";
    notification.classList.remove("hidden");

    setTimeout(() => {
      notification.classList.add("hidden");
    }, 3000);
  }

  showError(message) {
    this.hideLoading();
    this.showNotification(message, "error");
  }

  incrementStoryCount() {
    this.storyCount++;
    this.storyCountElement.textContent = this.storyCount;
    this.saveStoryCount();

    // Add celebration effect for milestones
    if (this.storyCount % 10 === 0) {
      this.celebrateMilestone();
    }
  }

  celebrateMilestone() {
    // Create confetti effect
    this.createConfetti();
    this.showNotification(
      `🎉 Milestone reached! ${this.storyCount} stories generated!`,
    );
  }

  createConfetti() {
    const colors = [
      "#4a90e2",
      "#ffffff",
      "#e74c3c",
      "#27ae60",
      "#f39c12",
      "#9b59b6",
    ];
    const confettiCount = 50;

    for (let i = 0; i < confettiCount; i++) {
      setTimeout(() => {
        const confetti = document.createElement("div");
        confetti.style.cssText = `
                    position: fixed;
                    top: -10px;
                    left: ${Math.random() * 100}vw;
                    width: 10px;
                    height: 10px;
                    background: ${colors[Math.floor(Math.random() * colors.length)]};
                    border-radius: 50%;
                    pointer-events: none;
                    z-index: 9999;
                    animation: confettiFall 3s linear forwards;
                `;

        document.body.appendChild(confetti);

        setTimeout(() => {
          confetti.remove();
        }, 3000);
      }, i * 50);
    }
  }

  saveStoryCount() {
    localStorage.setItem("storyGeneratorCount", this.storyCount.toString());
  }

  loadStoryCount() {
    const saved = localStorage.getItem("storyGeneratorCount");
    this.storyCount = saved ? parseInt(saved, 10) : 0;
    this.storyCountElement.textContent = this.storyCount;
  }
}

// Add confetti animation CSS
const style = document.createElement("style");
style.textContent = `
    @keyframes confettiFall {
        0% {
            transform: translateY(-100vh) rotate(0deg);
            opacity: 1;
        }
        100% {
            transform: translateY(100vh) rotate(720deg);
            opacity: 0;
        }
    }
`;
document.head.appendChild(style);

// Initialize the application when DOM is loaded
document.addEventListener("DOMContentLoaded", () => {
  new StoryGenerator();

  // Add some interactive background effects
  createFloatingElements();
});

function createFloatingElements() {
  const container = document.querySelector(".container");
  const elements = ["◆", "◇", "●", "○", "■", "□"];

  for (let i = 0; i < 6; i++) {
    const element = document.createElement("div");
    element.textContent = elements[i];
    element.style.cssText = `
            position: absolute;
            font-size: 2rem;
            opacity: 0.15;
            color: rgba(74, 144, 226, 0.6);
            pointer-events: none;
            animation: float ${5 + Math.random() * 5}s ease-in-out infinite;
            animation-delay: ${Math.random() * 5}s;
            left: ${Math.random() * 100}%;
            top: ${Math.random() * 100}%;
            text-shadow: 0 0 10px rgba(74, 144, 226, 0.3);
        `;

    container.appendChild(element);
  }
}

// Add floating animation
const floatingStyle = document.createElement("style");
floatingStyle.textContent = `
    @keyframes float {
        0%, 100% {
            transform: translateY(0px) rotate(0deg);
        }
        50% {
            transform: translateY(-20px) rotate(180deg);
        }
    }
`;
document.head.appendChild(floatingStyle);
