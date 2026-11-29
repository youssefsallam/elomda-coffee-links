const branchDetails = document.querySelector('details');
const branchSummary = branchDetails.querySelector('summary');
const branchPanel = branchDetails.querySelector('.branches-panel');
const branchContent = branchDetails.querySelector('.branches-content');
let expanded = branchDetails.open;
let panelAnimation = null;

branchDetails.classList.add('branches-enhanced');
branchDetails.dataset.expanded = String(expanded);
branchSummary.setAttribute('aria-expanded', String(expanded));
branchPanel.inert = !expanded;
branchPanel.style.height = expanded ? 'auto' : '0px';

branchSummary.addEventListener('click', event => {
  event.preventDefault();
  const currentHeight = branchPanel.getBoundingClientRect().height;
  expanded = !expanded;
  if (panelAnimation) panelAnimation.cancel();
  if (expanded) branchDetails.open = true;
  branchPanel.style.height = `${currentHeight}px`;
  branchPanel.inert = !expanded;
  branchDetails.dataset.expanded = String(expanded);
  branchSummary.setAttribute('aria-expanded', String(expanded));
  const targetHeight = expanded ? branchContent.getBoundingClientRect().height : 0;
  const animation = branchPanel.animate([
    { height: `${currentHeight}px` }, { height: `${targetHeight}px` },
  ], { duration: expanded ? 460 : 360, easing: 'cubic-bezier(.22, 1, .36, 1)', fill: 'both' });
  panelAnimation = animation;
  animation.finished.then(() => {
    if (panelAnimation !== animation) return;
    branchPanel.style.height = expanded ? 'auto' : '0px';
    if (!expanded) branchDetails.open = false;
    panelAnimation = null;
    animation.cancel();
  }).catch(() => {});
});
