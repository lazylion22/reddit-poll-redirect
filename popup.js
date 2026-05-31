const RULESET_ID = 'ruleset_polls_redirect';

document.addEventListener('DOMContentLoaded', async () => {
  const toggle = document.getElementById('redirectToggle');
  const statusBadge = document.getElementById('statusBadge');
  const statusText = document.getElementById('statusText');
  const card = document.querySelector('.card');
  const openPollsBtn = document.getElementById('openPollsBtn');

  // Function to sync UI with active ruleset status
  async function updateUIState() {
    try {
      // In Firefox (and Chrome), getEnabledRulesets retrieves currently enabled static rulesets
      const enabledRulesets = await chrome.declarativeNetRequest.getEnabledRulesets();
      const isEnabled = enabledRulesets.includes(RULESET_ID);
      
      toggle.checked = isEnabled;
      
      if (isEnabled) {
        statusBadge.className = 'status-badge active';
        statusText.textContent = 'Active';
        card.classList.add('active');
      } else {
        statusBadge.className = 'status-badge inactive';
        statusText.textContent = 'Disabled';
        card.classList.remove('active');
      }
    } catch (e) {
      console.error("Failed to query enabled rulesets:", e);
      statusBadge.className = 'status-badge inactive';
      statusText.textContent = 'Error';
    }
  }

  // Fetch initial state
  await updateUIState();

  // Handle ruleset toggle state changes
  toggle.addEventListener('change', async () => {
    const shouldEnable = toggle.checked;
    
    try {
      if (shouldEnable) {
        await chrome.declarativeNetRequest.updateEnabledRulesets({
          enableRulesetIds: [RULESET_ID]
        });
      } else {
        await chrome.declarativeNetRequest.updateEnabledRulesets({
          disableRulesetIds: [RULESET_ID]
        });
      }
      await updateUIState();
    } catch (e) {
      console.error("Failed to toggle rulesets:", e);
      // Revert the toggle UI if api update fails
      toggle.checked = !shouldEnable;
      await updateUIState();
    }
  });

  // Open /r/polls in a new tab
  openPollsBtn.addEventListener('click', () => {
    chrome.tabs.create({ url: 'https://sh.reddit.com/r/polls/' });
  });
});
