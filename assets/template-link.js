const templateId = new URLSearchParams(window.location.search).get('id');
const openTemplate = document.getElementById('open-template');

if (templateId && /^[a-z0-9][a-z0-9-]{0,79}$/.test(templateId)) {
  openTemplate.href = `vibeframe://template?id=${encodeURIComponent(templateId)}`;
  openTemplate.hidden = false;
} else {
  document.getElementById('template-help').textContent =
    'This link is missing a valid template. You can still browse layouts in VibeFrame.';
}
