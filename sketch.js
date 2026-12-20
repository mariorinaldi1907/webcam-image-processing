    let capture;
    let snapMarioImage;
    let greyProcessMarioImg;
    let redFillerMarioImg;
    let greenFillerMarioImg;
    let blueFillerMarioImg;
    let redThresMarioImg;
    let greenThresMarioImg;
    let blueThresMarioImg;
    let redMarioRinSlider;
    let greenMarioRinSlider;
    let blueMarioRinSlider;
    let snapshotTaken = false;
    let ycbcrMarioRinImg;
    let hslMarioRinImg;
    let ycbcrThresholdMarioRinSlider;
    let hslThresholdMarioRinSlider;
    let ycbcrMarioRinImgthreshold;
    let hslMarioRinImgthreshold;
    let faceMarioRinImg; 
    let faceDetectionImg; 
    let faceMarioKey = 1; 
    let detector;
    let marioClassify = objectdetect.frontalface;
    let filteredMarioRinImg;
    let marioGestureImg;
    let currentShape = 'circle';
    let selectedColor = [255, 255, 255];
    let instructions = "Instructions: \n\n" +
                       "1. Click anywhere on the screen using a mouse to capture\n a snapshot from the webcam.\n\n" +
                       "2. Adjust RGB thresholds and the Color conversion thresholds using sliders.\n\n" +
                       "3. For the face detection feature ensure that you have a clear background and\n your face is able to be seen clearly.\n Keep clicking on the mouse screen to refresh the picture with your updated background \n to ensure until a rectangle around your face can be seen\n and changes can be made using the keys.\n\n" +
                       "4. Press keys '1' to '4' to apply face \n manipulation (Grayscale, Blur, HSL color conversion and Pixelation).\n The face detection feature will appear in the box labelled 'Face Detection'. \n\n" +
                       "5. Hover over the mouse distance filter\n and gesture boxes to see effects.\n\n" +
                       "6. When hovering over the mouse distance filter\n you can choose to select various colors of purple, red, grey and brown\n from the box below to create different colored lighting.\n\n" +
                       "7. When hovering over the mouse gesture manipulation box \n use the keys 'a','s','d' to toggle between \n different shapes of circle, triangle and square respectively" ;

    function setup() {
      createCanvas(1600, 1000);
      capture = createCapture(VIDEO);
      capture.size(160, 120);
      capture.hide();
      snapMarioImage = createImage(160, 120);
      greyProcessMarioImg = createImage(160, 120);
      redFillerMarioImg = createImage(160, 120);
      greenFillerMarioImg = createImage(160, 120);
      blueFillerMarioImg = createImage(160, 120);
      redThresMarioImg = createImage(160, 120);
      greenThresMarioImg = createImage(160, 120);
      blueThresMarioImg = createImage(160, 120);
      redMarioRinSlider = createSlider(0, 255, 128);
      redMarioRinSlider.position(10, 300);
      greenMarioRinSlider = createSlider(0, 255, 128);
      greenMarioRinSlider.position(170, 300);
      blueMarioRinSlider = createSlider(0, 255, 128);
      blueMarioRinSlider.position(340, 300);
      ycbcrMarioRinImg = createImage(160, 120);
      hslMarioRinImg = createImage(160, 120);
      ycbcrThresholdMarioRinSlider = createSlider(0, 255, 128);
      ycbcrThresholdMarioRinSlider.position(340, 580);
      hslThresholdMarioRinSlider = createSlider(0, 255, 128);
      hslThresholdMarioRinSlider.position(170, 580);
      ycbcrMarioRinImgthreshold = createImage(160, 120);
      hslMarioRinImgthreshold = createImage(160, 120);
      detector = new objectdetect.detector(160, 120, 1.1, marioClassify);
      faceMarioRinImg = createImage(160, 120);
      filteredMarioRinImg = createImage(160, 120);
      marioGestureImg = createImage(160, 120);
    }

    function draw() {
      background(255);

      fill(230);
      rect(530, 10, 600, 550);

      fill(0);
      textSize(15);
      text(instructions, 540, 30);
      textSize(12);
      fill(0);


      if (snapshotTaken) {
        // Display existing images
        image(snapMarioImage, 0, 0, 160, 120);
        text("Snapshot Image", 10, 135);
        image(greyProcessMarioImg, 170, 0, 160, 120);
        text("Grayscale + Brightness", 180, 135); 
        image(redFillerMarioImg, 0, 140, 160, 120);
        text("Red Channel", 10, 275);
        image(greenFillerMarioImg, 170, 140, 160, 120);
        text("Green Channel", 180, 275);
        image(blueFillerMarioImg, 340, 140, 160, 120);
        text("Blue Channel", 350, 275);
        applyMariothreshold(redFillerMarioImg, redThresMarioImg, redMarioRinSlider.value(), 'r');
        image(redThresMarioImg, 0, 280, 160, 120);
        text("Red Threshold", 10, 415);
        applyMariothreshold(greenFillerMarioImg, greenThresMarioImg, greenMarioRinSlider.value(), 'g');
        image(greenThresMarioImg, 170, 280, 160, 120);
        text("Green Threshold", 180, 415);
        applyMariothreshold(blueFillerMarioImg, blueThresMarioImg, blueMarioRinSlider.value(), 'b');
        image(blueThresMarioImg, 340, 280, 160, 120);
        text("Blue Threshold", 350, 415);
        image(snapMarioImage, 0, 420, 160, 120);
        text("Snapshot Image (Repeat)", 10, 555);
        convertingToMarioYCbCr(snapMarioImage, ycbcrMarioRinImg);
        image(ycbcrMarioRinImg, 340, 420, 160, 120);
        text("YCbCr Color Space", 350, 555);
        convertingToMarioHSL(snapMarioImage, hslMarioRinImg);
        image(hslMarioRinImg, 170, 420, 160, 120);
        text("HSL Color Space", 180, 555);
        applyYCbCrThreshold(ycbcrMarioRinImg, redThresMarioImg, ycbcrThresholdMarioRinSlider.value());
        image(redThresMarioImg, 340, 560, 160, 120);
        text("YCbCr Threshold", 350, 695);
        applyHSLThreshold(hslMarioRinImg, greenThresMarioImg, hslThresholdMarioRinSlider.value());
        image(greenThresMarioImg, 170, 560, 160, 120);
        text("HSL Threshold", 180, 695);
        image(faceMarioRinImg, 0, 560, 160, 120);
        text("Face Detection", 10, 695); 
        applyMouseDistanceFilter(snapMarioImage, filteredMarioRinImg);
        image(filteredMarioRinImg, 170, 700, 160, 120); 
        text("Mouse Distance Filter", 180, 835); 
        applyMouseGestureManipulation(snapMarioImage, marioGestureImg);
        image(marioGestureImg, 340, 700, 160, 120);
        text("Mouse Gesture Face Manipulation", 350, 835);

          displayingColorMarioBoxes();
          faceDetection();
      } else {
        image(capture, 0, 0, 160, 120);
        text("Webcam Image", 10, 135);
      }
    }

    function applyMouseGestureManipulation(sourceImage, targetImage) {
        sourceImage.loadPixels();
        targetImage.loadPixels();
        let boxMarioX = 340; 
        let boxMarioY = 700; 
        let boxMarioWidth = 160;
        let boxMarioHeight = 120;
        if (mouseX > boxMarioX && mouseX < boxMarioX + boxMarioWidth && mouseY > boxMarioY && mouseY < boxMarioY + boxMarioHeight) {
            if (currentShape === 'circle') {
                applyCircleGesture(sourceImage, targetImage, boxMarioX, boxMarioY);
            } else if (currentShape === 'triangle') {
                applyTriangleGesture(sourceImage, targetImage, boxMarioX, boxMarioY);
            } else if (currentShape === 'square') {
                applySquareGesture(sourceImage, targetImage, boxMarioX, boxMarioY);
            }
        } else {
            for (let y = 0; y < sourceImage.height; y++) {
                for (let x = 0; x < sourceImage.width; x++) {
                    let index = (x + y * sourceImage.width) * 4;
                    targetImage.pixels[index + 0] = sourceImage.pixels[index + 0];
                    targetImage.pixels[index + 1] = sourceImage.pixels[index + 1];
                    targetImage.pixels[index + 2] = sourceImage.pixels[index + 2];
                    targetImage.pixels[index + 3] = 255;
                }
            }
        }

        targetImage.updatePixels();
    }


    function applyCircleGesture(sourceImage, targetImage, boxMarioX, boxMarioY) {
        let circleRadius = 50;
        for (let y = 0; y < sourceImage.height; y++) {
            for (let x = 0; x < sourceImage.width; x++) {
                let index = (x + y * sourceImage.width) * 4;
                let distanceToMouse = dist(mouseX - boxMarioX, mouseY - boxMarioY, x, y);
                if (distanceToMouse <= circleRadius) {
                    let gestureEffect = map(distanceToMouse, 0, circleRadius, 0.5, 0.2);
                    targetImage.pixels[index + 0] = sourceImage.pixels[index + 0] * gestureEffect;
                    targetImage.pixels[index + 1] = sourceImage.pixels[index + 1] * gestureEffect;
                    targetImage.pixels[index + 2] = sourceImage.pixels[index + 2] * gestureEffect;
                    targetImage.pixels[index + 3] = 255;
                } else {
                    targetImage.pixels[index + 0] = sourceImage.pixels[index + 0];
                    targetImage.pixels[index + 1] = sourceImage.pixels[index + 1];
                    targetImage.pixels[index + 2] = sourceImage.pixels[index + 2];
                    targetImage.pixels[index + 3] = 255;
                }
            }
        }
    }


    function applyTriangleGesture(sourceImage, targetImage, boxMarioX, boxMarioY) {
        let baseSize = 50;
        for (let y = 0; y < sourceImage.height; y++) {
            for (let x = 0; x < sourceImage.width; x++) {
                let index = (x + y * sourceImage.width) * 4;
                let relX = x - (mouseX - boxMarioX);
                let relY = y - (mouseY - boxMarioY);
                if (relY >= 0 && abs(relX) <= baseSize * (1 - relY / baseSize)) {
                    let gestureEffect = map(abs(relX), 0, baseSize, 0.5, 0.2);
                    targetImage.pixels[index + 0] = sourceImage.pixels[index + 0] * gestureEffect;
                    targetImage.pixels[index + 1] = sourceImage.pixels[index + 1] * gestureEffect;
                    targetImage.pixels[index + 2] = sourceImage.pixels[index + 2] * gestureEffect;
                    targetImage.pixels[index + 3] = 255;
                } else {
                    targetImage.pixels[index + 0] = sourceImage.pixels[index + 0];
                    targetImage.pixels[index + 1] = sourceImage.pixels[index + 1];
                    targetImage.pixels[index + 2] = sourceImage.pixels[index + 2];
                    targetImage.pixels[index + 3] = 255;
                }
            }
        }
    }

    function applySquareGesture(sourceImage, targetImage, boxMarioX, boxMarioY) {
        let squareSize = 50; // Size of the square
        for (let y = 0; y < sourceImage.height; y++) {
            for (let x = 0; x < sourceImage.width; x++) {
                let index = (x + y * sourceImage.width) * 4;
                let relX = x - (mouseX - boxMarioX);
                let relY = y - (mouseY - boxMarioY);
                if (abs(relX) <= squareSize / 2 && abs(relY) <= squareSize / 2) {
                    let gestureEffect = 0.4;
                    targetImage.pixels[index + 0] = sourceImage.pixels[index + 0] * gestureEffect;
                    targetImage.pixels[index + 1] = sourceImage.pixels[index + 1] * gestureEffect;
                    targetImage.pixels[index + 2] = sourceImage.pixels[index + 2] * gestureEffect;
                    targetImage.pixels[index + 3] = 255;
                } else {
                    targetImage.pixels[index + 0] = sourceImage.pixels[index + 0];
                    targetImage.pixels[index + 1] = sourceImage.pixels[index + 1];
                    targetImage.pixels[index + 2] = sourceImage.pixels[index + 2];
                    targetImage.pixels[index + 3] = 255;
                }
            }
        }
    }

    function applyMouseDistanceFilter(sourceImage, targetImage) {
      sourceImage.loadPixels();
      targetImage.loadPixels();
      let boxMarioX = 170; 
      let boxMarioY = 700; 
      let boxMarioWidth = 160;
      let boxMarioHeight = 120;
      if (mouseX > boxMarioX && mouseX < boxMarioX + boxMarioWidth && mouseY > boxMarioY && mouseY < boxMarioY + boxMarioHeight) {
        for (let y = 0; y < sourceImage.height; y++) {
          for (let x = 0; x < sourceImage.width; x++) {
            let index = (x + y * sourceImage.width) * 4;
            let distance = dist(mouseX, mouseY, boxMarioX + x, boxMarioY + y);
            let intensity = map(distance, 0, 200, 1, 0); 
            let originalR = sourceImage.pixels[index + 0];
            let originalG = sourceImage.pixels[index + 1];
            let originalB = sourceImage.pixels[index + 2];
            targetImage.pixels[index + 0] = originalR * (1 - intensity) + selectedColor[0] * intensity;
            targetImage.pixels[index + 1] = originalG * (1 - intensity) + selectedColor[1] * intensity;
            targetImage.pixels[index + 2] = originalB * (1 - intensity) + selectedColor[2] * intensity;
            targetImage.pixels[index + 3] = 255;
          }
        }
      } else {
        for (let y = 0; y < sourceImage.height; y++) {
          for (let x = 0; x < sourceImage.width; x++) {
            let index = (x + y * sourceImage.width) * 4;
            targetImage.pixels[index + 0] = sourceImage.pixels[index + 0];
            targetImage.pixels[index + 1] = sourceImage.pixels[index + 1];
            targetImage.pixels[index + 2] = sourceImage.pixels[index + 2];
            targetImage.pixels[index + 3] = 255;
          }
        }
      }
      targetImage.updatePixels();
    }

    function mousePressed() {
      snapMarioImage.copy(capture, 0, 0, capture.width, capture.height, 0, 0, 160, 120);
        faceDetectionImg = capture.get();
      snapshotTaken = true;

      processMarioRinImage();
      processRedMarioChannel();
      processGreenMarioChannel();
      processBlueMarioChannel();
      faceMarioRinImg.copy(snapMarioImage, 0, 0, snapMarioImage.width, snapMarioImage.height, 0, 0, 160, 120);
        let colors = [
        { name: "Purple", color: [128, 0, 128], x: 170, y: 850 },
        { name: "Red", color: [255, 0, 0], x: 210, y: 850 },
        { name: "Grey", color: [128, 128, 128], x: 250, y: 850 },
        { name: "Brown", color: [165, 42, 42], x: 290, y: 850 }
      ];
      for (let i = 0; i < colors.length; i++) {
        if (mouseX > colors[i].x && mouseX < colors[i].x + 30 && mouseY > colors[i].y && mouseY < colors[i].y + 30) {
          selectedColor = colors[i].color; 
          console.log(`Selected color: ${colors[i].name}`);
        }
      }
    }

    function displayingColorMarioBoxes() {
      let colors = [
        { name: "Purple", color: [128, 0, 128], x: 170, y: 850 },
        { name: "Red", color: [255, 0, 0], x: 210, y: 850 },
        { name: "Grey", color: [128, 128, 128], x: 250, y: 850 },
        { name: "Brown", color: [165, 42, 42], x: 290, y: 850 }
      ];
      for (let i = 0; i < colors.length; i++) {
        fill(colors[i].color);
        rect(colors[i].x, colors[i].y, 30, 30);
        fill(0);
        text(colors[i].name, colors[i].x, colors[i].y + 45);
      }
    }

    function processMarioRinImage() {
      snapMarioImage.loadPixels();
      greyProcessMarioImg.loadPixels();

      for (let y = 0; y < snapMarioImage.height; y++) {
        for (let x = 0; x < snapMarioImage.width; x++) {
          let index = (x + y * snapMarioImage.width) * 4;
          let r = snapMarioImage.pixels[index + 0];
          let g = snapMarioImage.pixels[index + 1];
          let b = snapMarioImage.pixels[index + 2];
          let gray = (r + g + b) / 3;
          gray = min(255, gray + 51);
          greyProcessMarioImg.pixels[index + 0] = gray;
          greyProcessMarioImg.pixels[index + 1] = gray;
          greyProcessMarioImg.pixels[index + 2] = gray;
          greyProcessMarioImg.pixels[index + 3] = 255;
        }
      }

      greyProcessMarioImg.updatePixels();
    }

    function processRedMarioChannel() {
        snapMarioImage.loadPixels();
        redFillerMarioImg.loadPixels();
        for (let y = 0; y < snapMarioImage.height; y++) {
            for (let x = 0; x < snapMarioImage.width; x++) {
                let index = (x + y * snapMarioImage.width) * 4;
                let r = snapMarioImage.pixels[index + 0];
                redFillerMarioImg.pixels[index + 0] = r;
                redFillerMarioImg.pixels[index + 1] = 0;
                redFillerMarioImg.pixels[index + 2] = 0;
                redFillerMarioImg.pixels[index + 3] = 255;
            }
        }
        redFillerMarioImg.updatePixels();
    }

    function processGreenMarioChannel() {
        snapMarioImage.loadPixels();
        greenFillerMarioImg.loadPixels();
        for (let y = 0; y < snapMarioImage.height; y++) {
            for (let x = 0; x < snapMarioImage.width; x++) {
                let index = (x + y * snapMarioImage.width) * 4;
                let g = snapMarioImage.pixels[index + 1];
                greenFillerMarioImg.pixels[index + 0] = 0;
                greenFillerMarioImg.pixels[index + 1] = g;
                greenFillerMarioImg.pixels[index + 2] = 0;
                greenFillerMarioImg.pixels[index + 3] = 255;
            }
        }
        greenFillerMarioImg.updatePixels();
    }

    function processBlueMarioChannel() {
        snapMarioImage.loadPixels();
        blueFillerMarioImg.loadPixels();
        for (let y = 0; y < snapMarioImage.height; y++) {
            for (let x = 0; x < snapMarioImage.width; x++) {
                let index = (x + y * snapMarioImage.width) * 4;
                let b = snapMarioImage.pixels[index + 2];
                blueFillerMarioImg.pixels[index + 0] = 0;
                blueFillerMarioImg.pixels[index + 1] = 0;
                blueFillerMarioImg.pixels[index + 2] = b;
                blueFillerMarioImg.pixels[index + 3] = 255;
            }
        }
        blueFillerMarioImg.updatePixels();
    }

    function applyMariothreshold(sourceImage, targetImage, thresholdValue, colorChannel) {
        sourceImage.loadPixels();
        targetImage.loadPixels();
        for (let y = 0; y < sourceImage.height; y++) {
            for (let x = 0; x < sourceImage.width; x++) {
                let index = (x + y * sourceImage.width) * 4;
                let channelValue = sourceImage.pixels[index + (colorChannel === 'r' ? 0 : colorChannel === 'g' ? 1 : 2)];
                if (channelValue > thresholdValue) {
                    targetImage.pixels[index + 0] = colorChannel === 'r' ? 255 : 0;
                    targetImage.pixels[index + 1] = colorChannel === 'g' ? 255 : 0;
                    targetImage.pixels[index + 2] = colorChannel === 'b' ? 255 : 0;
                } else {
                    targetImage.pixels[index + 0] = 0;
                    targetImage.pixels[index + 1] = 0;
                    targetImage.pixels[index + 2] = 0;
                }
                targetImage.pixels[index + 3] = 255;
            }
        }
        targetImage.updatePixels();
    }

    function convertingToMarioYCbCr(sourceImage, targetImage) {
      sourceImage.loadPixels();
      targetImage.loadPixels();
      for (let yIndex = 0; yIndex < sourceImage.height; yIndex++) {
        for (let x = 0; x < sourceImage.width; x++) {
          let index = (x + yIndex * sourceImage.width) * 4;
          let r = sourceImage.pixels[index + 0];
          let g = sourceImage.pixels[index + 1];
          let b = sourceImage.pixels[index + 2];
          // Convert RGB to YCbCr
          let Y  = 0.299 * r + 0.587 * g + 0.114 * b;
          let Cb = 128 - 0.168736 * r - 0.331264 * g + 0.5 * b;
          let Cr = 128 + 0.5 * r - 0.418688 * g - 0.081312 * b;
          let rYCbCr = Y;
          let gYCbCr = Cb;
          let bYCbCr = Cr;
          targetImage.pixels[index + 0] = rYCbCr;
          targetImage.pixels[index + 1] = gYCbCr;
          targetImage.pixels[index + 2] = bYCbCr;
          targetImage.pixels[index + 3] = 255; 
        }
      }

      targetImage.updatePixels();
    }

    function convertingToMarioHSL(sourceImage, targetImage) {
      sourceImage.loadPixels();
      targetImage.loadPixels();

      for (let yIndex = 0; yIndex < sourceImage.height; yIndex++) {
        for (let x = 0; x < sourceImage.width; x++) {
          let index = (x + yIndex * sourceImage.width) * 4;
          let r = sourceImage.pixels[index + 0] / 255;
          let g = sourceImage.pixels[index + 1] / 255;
          let b = sourceImage.pixels[index + 2] / 255;
          let maxC = max(r, g, b);
          let minC = min(r, g, b);
          // Lightness (L)
          let L = (maxC + minC) / 2;
          // Saturation (S)
          let S = 0;
          if (maxC != minC) {
            if (L < 0.5) {
              S = (maxC - minC) / (maxC + minC);
            } else {
              S = (maxC - minC) / (2.0 - maxC - minC);
            }
          }
          // Hue (H)
          let H = 0;
          if (maxC == r) {
            H = (g - b) / (maxC - minC);
          } else if (maxC == g) {
            H = 2.0 + (b - r) / (maxC - minC);
          } else if (maxC == b) {
            H = 4.0 + (r - g) / (maxC - minC);
          }
          H = H * 60;
          if (H < 0) {
            H += 360;
          }
          let hHSL = H * (255 / 360);
          let sHSL = S * 255;
          let lHSL = L * 255;
          targetImage.pixels[index + 0] = hHSL;
          targetImage.pixels[index + 1] = sHSL; 
          targetImage.pixels[index + 2] = lHSL; 
          targetImage.pixels[index + 3] = 255; 
        }
      }
      targetImage.updatePixels();
    }

    function applyYCbCrThreshold(sourceImage, targetImage, thresholdValue) {
        sourceImage.loadPixels();
        targetImage.loadPixels();
        for (let y = 0; y < sourceImage.height; y++) {
            for (let x = 0; x < sourceImage.width; x++) {
                let index = (x + y * sourceImage.width) * 4;
                let Y = sourceImage.pixels[index + 0];
                let Cb = sourceImage.pixels[index + 1];
                let Cr = sourceImage.pixels[index + 2];
                if (Y > thresholdValue) {
                    targetImage.pixels[index + 0] = Y; 
                    targetImage.pixels[index + 1] = Cb; 
                    targetImage.pixels[index + 2] = Cr;
                } else {
                    targetImage.pixels[index + 0] = 0;
                    targetImage.pixels[index + 1] = 128; 
                    targetImage.pixels[index + 2] = 128; 
                }
                targetImage.pixels[index + 3] = 255;
            }
        }
        targetImage.updatePixels();
    }

    function applyHSLThreshold(sourceImage, targetImage, thresholdValue) {
        sourceImage.loadPixels();
        targetImage.loadPixels();
        for (let y = 0; y < sourceImage.height; y++) {
            for (let x = 0; x < sourceImage.width; x++) {
                let index = (x + y * sourceImage.width) * 4;
                let H = sourceImage.pixels[index + 0];
                let S = sourceImage.pixels[index + 1];
                let L = sourceImage.pixels[index + 2];
                if (L > thresholdValue) {
                    targetImage.pixels[index + 0] = H;
                    targetImage.pixels[index + 1] = S; 
                    targetImage.pixels[index + 2] = L;
                } else {
                    targetImage.pixels[index + 0] = 0;
                    targetImage.pixels[index + 1] = 0; 
                    targetImage.pixels[index + 2] = 0; 
                }
                targetImage.pixels[index + 3] = 255; 
            }
        }
        targetImage.updatePixels();
    }

    function faceDetection() {
        var detector; 
        var marioClassify = objectdetect.frontalface; 
        var faces = []; 
        var scaleFactor = 2; 
        detector = new objectdetect.detector(160, 120, scaleFactor, marioClassify); 
        faces = detector.detect(faceDetectionImg.canvas); 
        for (var i = 0; i < faces.length; i++){
            var marioface = faces[i];
            if (marioface[4] > 1){
                var faceMarioX = marioface[0] + 0;
                var faceMarioY = marioface[1] + 560;
                var faceMarioWidth = marioface[2];
                var faceMarioHeight = marioface[3];
                // Apply different effects based on the faceMarioKey value
                if (faceMarioKey == 1) {
                    greyScaleMarioApply(faceMarioX, faceMarioY, faceMarioWidth, faceMarioHeight);
                } else if (faceMarioKey == 2) {
                    blurMarioApply(faceMarioX, faceMarioY, faceMarioWidth, faceMarioHeight);
                } else if (faceMarioKey == 3) {
                    marioFaceHSL(faceMarioX, faceMarioY, faceMarioWidth, faceMarioHeight);
                } else if (faceMarioKey == 4) {
                    pixelMarioFace(faceMarioX, faceMarioY, faceMarioWidth, faceMarioHeight);
                }
                // Draw a rectangle around the detected face
                push();
                strokeWeight(2.1);
                stroke('white'); 
                noFill();
                rect(faceMarioX, faceMarioY, faceMarioWidth, faceMarioHeight); 
                pop();
            }
        }
    }

    function greyScaleMarioApply(x, y, w, h) {
        var faceMarioImage = faceDetectionImg.get(x - 0, y - 560, w, h);   
        faceMarioImage.loadPixels();
        for (var i = 0; i < faceMarioImage.pixels.length; i += 4) {
            var mR = faceMarioImage.pixels[i]; 
            var mG = faceMarioImage.pixels[i + 1];
            var mB = faceMarioImage.pixels[i + 2];
            var gray = mR * 0.299 + mG * 0.587 + mB * 0.114; 
            faceMarioImage.pixels[i] = gray;    
            faceMarioImage.pixels[i + 1] = gray; 
            faceMarioImage.pixels[i + 2] = gray; 
        }
        faceMarioImage.updatePixels();
        if (faceMarioKey == 1) {
            image(faceMarioImage, x, y, w, h); 
        } else {
            return faceMarioImage; 
        }
    }

    function blurMarioApply(x, y, w, h) {
        let kernel = [
            [1 / 9, 1 / 9, 1 / 9],
            [1 / 9, 1 / 9, 1 / 9],
            [1 / 9, 1 / 9, 1 / 9]
        ]; 
        let faceMarioImage = faceDetectionImg.get(x - 0, y - 560, w, h); 
        faceMarioImage.loadPixels(); 
        let output = createImage(w, h);
        output.loadPixels();
        for (let i = 1; i < h - 1; i++) {
            for (let j = 1; j < w - 1; j++) {
                let sumMarioR = 0, sumMarioG = 0, sumMarioB = 0;
                for (let ky = -1; ky <= 1; ky++) {
                    for (let kx = -1; kx <= 1; kx++) {
                        let pixelMarIndex = ((j + kx) + (i + ky) * w) * 4;
                        sumMarioR += faceMarioImage.pixels[pixelMarIndex] * kernel[ky + 1][kx + 1];
                        sumMarioG += faceMarioImage.pixels[pixelMarIndex + 1] * kernel[ky + 1][kx + 1];
                        sumMarioB += faceMarioImage.pixels[pixelMarIndex + 2] * kernel[ky + 1][kx + 1];
                    }
                }
                let outputMarInd = (j + i * w) * 4;
                output.pixels[outputMarInd] = sumMarioR;
                output.pixels[outputMarInd + 1] = sumMarioG;
                output.pixels[outputMarInd + 2] = sumMarioB;
                output.pixels[outputMarInd + 3] = 255;
            }
        }
        output.updatePixels(); 
        if (faceMarioKey == 2) {
            image(output, x, y, w, h); 
        } else {
            return output; 
        }
    }

    function marioFaceHSL(x, y, w, h) {
        let faceMarioImage = faceDetectionImg.get(x-0 , y-560, w, h);
        faceMarioImage.loadPixels();
        for (let i = 0; i < faceMarioImage.pixels.length; i += 4) {
            let r = faceMarioImage.pixels[i] / 255;
            let g = faceMarioImage.pixels[i + 1] / 255;
            let b = faceMarioImage.pixels[i + 2] / 255;
            let maxC = max(r, g, b);
            let minC = min(r, g, b);
            let L = (maxC + minC) / 2;
            let S = (maxC === minC) ? 0 : (L < 0.5 ? (maxC - minC) / (maxC + minC) : (maxC - minC) / (2.0 - maxC - minC));
            let H = 0;
            if (maxC == r) {
                H = (g - b) / (maxC - minC);
            } else if (maxC == g) {
                H = 2.0 + (b - r) / (maxC - minC);
            } else if (maxC == b) {
                H = 4.0 + (r - g) / (maxC - minC);
            }
            H = (H * 60 + 360) % 360;
            faceMarioImage.pixels[i] = H * (255 / 360);
            faceMarioImage.pixels[i + 1] = S * 255;
            faceMarioImage.pixels[i + 2] = L * 255;
        }
        faceMarioImage.updatePixels();
        image(faceMarioImage, x, y);
    }

    function pixelMarioFace(x, y, w, h) {
        let pixelationSize = 5; 
        let faceMarioImage = faceDetectionImg.get(x-0, y-560, w, h);
        faceMarioImage.loadPixels();
        for (let i = 0; i < faceMarioImage.pixels.length; i += 4) {
            let r = faceMarioImage.pixels[i];
            let g = faceMarioImage.pixels[i + 1];
            let b = faceMarioImage.pixels[i + 2];
            let gray = r * 0.299 + g * 0.587 + b * 0.114; 
            faceMarioImage.pixels[i] = gray;
            faceMarioImage.pixels[i + 1] = gray;
            faceMarioImage.pixels[i + 2] = gray;
        }
        for (let i = 0; i < h; i += pixelationSize) {
            for (let j = 0; j < w; j += pixelationSize) {
                let sumMarioGray = 0;
                let count = 0;
                for (let dy = 0; dy < pixelationSize; dy++) {
                    for (let dx = 0; dx < pixelationSize; dx++) {
                        let pixelX = j + dx;
                        let pixelY = i + dy;
                        if (pixelX < w && pixelY < h) {
                            let index = (pixelX + pixelY * w) * 4;
                            sumMarioGray += faceMarioImage.pixels[index];
                            count++;
                        }
                    }
                }
                let avgGray = sumMarioGray / count;
                for (let dy = 0; dy < pixelationSize; dy++) {
                    for (let dx = 0; dx < pixelationSize; dx++) {
                        let pixelX = j + dx;
                        let pixelY = i + dy;
                        if (pixelX < w && pixelY < h) {
                            let index = (pixelX + pixelY * w) * 4;
                            faceMarioImage.pixels[index] = avgGray;
                            faceMarioImage.pixels[index + 1] = avgGray; 
                            faceMarioImage.pixels[index + 2] = avgGray; 
                            faceMarioImage.pixels[index + 3] = 255;    
                        }
                    }
                }
            }
        }
        faceMarioImage.updatePixels();
        image(faceMarioImage, x, y); 
    }

    function keyPressed() {
        if (key === '1') {
            faceMarioKey = 1;
            console.log("faceMarioKey set to: " + faceMarioKey);
        } else if (key === '2') {
            faceMarioKey = 2;
            console.log("faceMarioKey set to: " + faceMarioKey);
        } else if (key === '3') {
            faceMarioKey = 3;
            console.log("faceMarioKey set to: " + faceMarioKey);
        } else if (key === '4') {
            faceMarioKey = 4;
            console.log("faceMarioKey set to: " + faceMarioKey);
        } else if (key === 'a') {
            currentShape = 'circle';
            console.log("circle" );
        } else if (key === 's') {
            currentShape = 'triangle';
            console.log("triangle");
        } else if (key === 'd') {
            currentShape = 'square';
            console.log("square");
        }
    }


/*Graphics Programming – Final Report 

QUESTION 1:

Applying thresholding to the RGB channels separately, I was able to find out various characteristics:
-	Red Channel: The thresholding resulted in emphasize on areas of the image with higher red intensity. Places with less red are suppressed and this leads to a more segmented appearance.
-	Green Channel: The thresholding highlights the regions with higher green content, which lead to a different pattern of segmentation compared to the red and blue channels. The intensity tends to be more uniform due to the presence of green in many natural scenes 
-	Blue Channel: Produces more scattered and fragmented thresholding results dure to less intensity of blue found in the natural images. Resulting in more noisier outputs depending on image content

In a nutshell, the thresholding results for RGB channels come from varying distributions and intensities of these colours in the image. They each highlight various aspects of the image, leading to unique visual outcomes.

QUESTION 2:

HSL thresholding: Thresholding here often leads to more consistent and smoother results. The seperatation of saturation, hue and lightness allows for better control over the visual output, reducing noise compared to RGB. Lightness however may still introduce some noise, especially in low-contrast areas.

YCbCr thresholding: The YCbCr colour space tends to produce a more nuanced result, especially when focused on the Y channel. The separation of chroma( Cr and Cb ) from luminance (y) helps in reducing noise, making the threshold image cleaner. Some images might exhibit artifacts or minor noise due to the nature of chrominance components.

Generally HSL and YCbCr thresholding produce less noisy and more visually coherent results compared to RGB. These colour spaces are therefore designed to separate luminance from colour information, allowing for more precise control over the thresholding process
 
Question 3 : Challenges and Solutions 

Face Detection : Implementing the face detection feature was challenging due to ensuring accurate detection across various images could be observed. This led to need for fine-tuning the algorithm because of inconsistent results. Adjustments to the confidence threshold were necessary to achieve better performance. 

Project Completion: The project was successfully completed. However, to further improve the face detection feature, more time could be spent on refining algo and exploring more sophisticated face detection methods. Deep Learning-based models could in turn provide more accurate and reliable results.

In totality, I learnt how to ensure that there was successful project completion but also create various opportunities for innovation and further development 

Question 4: Enhancements 

I did two extensions which are the Mouse Gesture Manipulation and Mouse Distance Filter. 

Mouse Gesture Manipulation: This feature basically lets users apply visual effects, such as darkening or shape-based adjustments, by moving the mouse over specific areas and allowing real-time interaction. This also allows creative photography to be done by applying selective effects, like vignetting to enhance artistic impression. It allows artists to allows manipulate images interactively.

Mouse Distance Filter : Adjusts colour blending based on how close the mouse up to a pixel. This creates gradient-like effects, giving users control over colour transitions and helps the photography and marketing design. Furthermore, enhancing colours selectively draws attention to key areas and colour transitions to highlight important elements 
*/