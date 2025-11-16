class CameraFlipExtension {
    constructor(runtime) {
        this.runtime = runtime;

        // Keep track of flip state
        this.flipped = false;
    }

    // This is the command block
    flipCamera() {
        const cam = document.querySelector("video");
        if (!cam) return;

        this.flipped = !this.flipped;

        cam.style.transform = this.flipped ? "scaleX(-1)" : "scaleX(1)";
    }

    // Scratch block definitions
    getInfo() {
        return {
            id: "cameraFlip",
            name: "Camera Flip",

            blocks: [
                {
                    opcode: "flipCamera",
                    blockType: "command",
                    text: "flip camera"
                }
            ]
        };
    }
}

module.exports = CameraFlipExtension;
