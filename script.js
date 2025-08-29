document.addEventListener('DOMContentLoaded', () => {
    const videoUrlInput = document.getElementById('videoUrl');
    const downloadButton = document.getElementById('downloadButton');
    const messageDiv = document.getElementById('message');
    const loadingDiv = document.getElementById('loading');
    const videoDetailsSection = document.getElementById('videoDetailsSection');
    const videoThumbnail = document.getElementById('videoThumbnail');
    const videoTitle = document.getElementById('videoTitle');
    const videoUploader = document.getElementById('videoUploader');
    const videoDuration = document.getElementById('videoDuration');
    const formatOptionsDiv = document.getElementById('formatOptions');

    // Function to display messages
    function showMessage(msg, type = 'error') {
        messageDiv.textContent = msg;
        messageDiv.className = `message ${type}`;
        messageDiv.style.display = 'block';
    }

    // Function to hide messages
    function hideMessage() {
        messageDiv.style.display = 'none';
    }

    // Function to show/hide loading spinner
    function showLoading(show) {
        loadingDiv.style.display = show ? 'flex' : 'none';
        downloadButton.disabled = show;
        videoUrlInput.disabled = show;
    }

    // Simulate API call to fetch video details and formats
    async function fetchVideoDetails(url) {
        showLoading(true);
        hideMessage();
        videoDetailsSection.style.display = 'none';
        formatOptionsDiv.innerHTML = '';

        // In a real application, you would make a fetch request to your backend:
        // const response = await fetch('/api/get-video-info', {
        //     method: 'POST',
        //     headers: { 'Content-Type': 'application/json' },
        //     body: JSON.stringify({ url: url })
        // });
        // const data = await response.json();

        // --- SIMULATED DATA FOR DEMONSTRATION ---
        await new Promise(resolve => setTimeout(resolve, 2000)); // Simulate network delay
        const isYouTube = url.includes('youtube.com') || url.includes('youtu.be');
        const isFacebook = url.includes('facebook.com') || url.includes('fb.watch');

        if (!isYouTube && !isFacebook) {
            showMessage('Please enter a valid YouTube or Facebook video URL.', 'error');
            showLoading(false);
            return;
        }

        const simulatedData = {
            title: isYouTube ? "Never Gonna Give You Up" : "Funny Cat Video Compilation",
            uploader: isYouTube ? "Rick Astley" : "CatsAreLife Official",
            thumbnail: isYouTube ? "https://i.ytimg.com/vi/dQw4w9WgXcQ/hq720.jpg" : "https://via.placeholder.com/180x100?text=Facebook+Video",
            duration: isYouTube ? "3:33" : "5:12",
            formats: [
                { quality: "1080p", type: "MP4", size: "60MB", url: "#" },
                { quality: "720p", type: "MP4", size: "30MB", url: "#" },
                { quality: "360p", type: "MP4", size: "10MB", url: "#" },
                { quality: "MP3", type: "Audio", size: "3MB", url: "#" }
            ]
        };
        // --- END SIMULATED DATA ---

        showLoading(false);

        // Populate video details
        videoThumbnail.src = simulatedData.thumbnail;
        videoTitle.textContent = simulatedData.title;
        videoUploader.textContent = `Uploader: ${simulatedData.uploader}`;
        videoDuration.textContent = `Duration: ${simulatedData.duration}`;

        // Populate format options
        simulatedData.formats.forEach(format => {
            const formatItem = document.createElement('div');
            formatItem.className = 'format-item';
            formatItem.innerHTML = `
                <strong>${format.quality}</strong>
                <span>${format.type} - ${format.size}</span>
                <a href="${format.url}" download="${simulatedData.title.replace(/ /g, '_')}_${format.quality}.${format.type.toLowerCase()}">Download</a>
            `;
            formatOptionsDiv.appendChild(formatItem);
        });

        videoDetailsSection.style.display = 'block';
    }

    downloadButton.addEventListener('click', () => {
        const url = videoUrlInput.value.trim();
        if (url) {
            fetchVideoDetails(url);
        } else {
            showMessage('Please enter a video URL.', 'error');
        }
    });

    videoUrlInput.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') {
            downloadButton.click();
        }
    });
});