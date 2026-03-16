const video = document.getElementById("video");
const canvas = document.getElementById("canvas");
const ctx = canvas.getContext("2d");

canvas.width = 480;
canvas.height = 270;

video.addEventListener("play", () => {

    function drawFrame(){
        if(video.paused || video.ended) return;

        ctx.drawImage(video,0,0,canvas.width,canvas.height);

        let frame = ctx.getImageData(0,0,canvas.width,canvas.height);
        let data = frame.data;

        for(let i=0;i<data.length;i+=4){

            let gray = (data[i]+data[i+1]+data[i+2])/3;

            if(gray > 120){
                data[i] = 255;
                data[i+1] = 255;
                data[i+2] = 255;
            }else{
                data[i] = 0;
                data[i+1] = 0;
                data[i+2] = 0;
            }
        }

        ctx.putImageData(frame,0,0);

        requestAnimationFrame(drawFrame);
    }

    drawFrame();

});