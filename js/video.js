var video;

window.addEventListener("load", function() {
	console.log("Good job opening the window")

	video = document.querySelector("#player1");
	video.autoplay = false;
	video.loop = false;

    console.log("Autoplay is set to " + video.autoplay);
    console.log("Loop is set to " + video.loop);
});

document.querySelector("#play").addEventListener("click", function() {console.log(
	"Play Video");
	video.play();
    document.querySelector("#volume").textContent = video.volume*100 + "%";
});

document.querySelector("#pause").addEventListener("click", function() {console.log(
	"Pause Video");
	video.pause();
});

document.querySelector("#slower").addEventListener("click", function() {
	video.playbackRate*=0.9;
	console.log("Video speed is now at " + video.playbackRate);
});

document.querySelector("#faster").addEventListener("click", function() {
	video.playbackRate/=0.9;
	console.log("Video speed is now at " + video.playbackRate);
});

document.querySelector("#skip").addEventListener("click", function() {
	if (video.duration - video.currentTime >= 10) {
		video.currentTime+= 10;
	}
	else {
		video.currentTime = 0;
	}
	console.log("Video location is now at " + video.currentTime);
});

document.querySelector("#mute").addEventListener("click", function() {
	if (video.muted === true) {
		video.muted = false;
		document.querySelector("#mute").textContent = "Mute";
		console.log("Video is unmuted");
	}
	else {
		video.muted = true;
		document.querySelector("#mute").textContent = "Unmute";
		console.log("Video is on mute");
	}
});

document.querySelector("#vintage").addEventListener("click", function() {
	video.classList.add("oldSchool");
});

document.querySelector("#orig").addEventListener("click", function() {
	video.classList.remove("oldSchool");
});

document.querySelector("#slider").addEventListener("input", function() {
	let volume = document.querySelector("#slider").value
	video.volume = volume/100
	document.querySelector("#volume").textContent = volume + "%";

	console.log("Volume is at " + volume + "%");
});

