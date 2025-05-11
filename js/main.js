import { tracks } from 'tracks';
import { Tombstone } from 'tombstone';

document.addEventListener('DOMContentLoaded', () => {
    initGraveyard();
});

function initGraveyard() {
    const container = document.getElementById('tombstones-container');
    
    tracks.forEach(track => {
        const tombstone = new Tombstone(track);
        container.appendChild(tombstone.render());
    });
    
    // Add a subtle fog animation
    animateFog();
}

function animateFog() {
    const fog = document.querySelector('.fog');
    if (!fog) return;
    
    // Fog already has CSS animation, but we could add more dynamic behavior here
}

