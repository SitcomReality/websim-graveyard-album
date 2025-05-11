export class Tombstone {
    constructor(track) {
        this.track = track;
        this.element = null;
    }
    
    render() {
        const tombstone = document.createElement('div');
        tombstone.className = 'tombstone';
        
        // Add crack overlay effect
        const crack = document.createElement('div');
        crack.className = 'tombstone-crack';
        tombstone.appendChild(crack);
        
        // Track number
        const trackNumber = document.createElement('div');
        trackNumber.className = 'tombstone-track-number';
        trackNumber.textContent = `Track ${this.track.number}`;
        tombstone.appendChild(trackNumber);
        
        // Track title (epitaph)
        const title = document.createElement('div');
        title.className = 'tombstone-title';
        title.textContent = `"${this.track.title}"`;
        tombstone.appendChild(title);
        
        // Duration
        const duration = document.createElement('div');
        duration.className = 'tombstone-duration';
        duration.textContent = this.track.duration;
        tombstone.appendChild(duration);
        
        // Separator
        const separator = document.createElement('div');
        separator.className = 'tombstone-separator';
        tombstone.appendChild(separator);
        
        // Buttons
        const buttons = document.createElement('div');
        buttons.className = 'tombstone-buttons';
        
        const shareBtn = this.createButton('Share');
        const lyricsBtn = this.createButton('Lyrics');
        const listenBtn = this.createButton('Listen');
        const downloadBtn = this.createButton('Download');
        
        buttons.appendChild(shareBtn);
        buttons.appendChild(lyricsBtn);
        buttons.appendChild(listenBtn);
        buttons.appendChild(downloadBtn);
        
        tombstone.appendChild(buttons);
        
        this.element = tombstone;
        return tombstone;
    }
    
    createButton(text) {
        const button = document.createElement('button');
        button.textContent = text;
        button.addEventListener('click', () => this.handleButtonClick(text));
        return button;
    }
    
    handleButtonClick(action) {
        const track = this.track;
        
        switch(action) {
            case 'Share':
                alert(`Share "${track.title}" (Track ${track.number})`);
                break;
            case 'Lyrics':
                alert(`Lyrics for "${track.title}" (Track ${track.number})`);
                break;
            case 'Listen':
                alert(`Now playing "${track.title}" (Track ${track.number})`);
                break;
            case 'Download':
                alert(`Downloading "${track.title}" (Track ${track.number})`);
                break;
        }
    }
}

