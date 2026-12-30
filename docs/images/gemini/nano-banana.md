# Nano Banana diagram to illustrate Chinese characters

- https://gemini.google.com/app/1d75753f6ebdfa07

## 1. Animating "Nano Banana" Diagrams

Nano Banana itself is still a **still-image model**—Google's latest release, **Nano Banana 3** (December 2026), focuses on precise editing, isolating objects, splitting flat images into editable layers, and up to 8K upscaling rather than native video.

However, Google's workflow for animating diagrams uses a **two-step pipeline**:

1. **Generate the clean diagram** in Nano Banana (with the exact layout, labels, and layers you want—just like your `@textbook_scientific_diagram` style).
2. **Animate it with Veo 3.1 (or Omni)** using image-to-video: you pass the generated diagram as the **first frame** (or both first and last frames) and prompt the model to animate the flow—for example, pulsing teal signals moving along the optic nerve and magenta pulses triggering tear release from the lacrimal gland.

If you'd like to explore how creators turn still visuals generated with the model into motion, [How To Create 3D Animation Using Nano Banana](https://www.youtube.com/watch?v=XyhHDlIpFDM&vl=en-US) walks through a practical workflow for building animated sequences from Nano Banana frames.


## How to Animate Your Diagram Frames

Since your diagram style (`@textbook_scientific_diagram`) uses clean, flat vector layouts with color-coded pathways, animating it works best as a **frame-to-frame pipeline**:

1. **Lock down the keyframes (Nano Banana)**
* **Start frame (State A):** Your existing clean diagram (`watermarked_img_9804273095410149720.jpg`), keeping the cream background `#F7F4EB`, crisp linework, and Roboto labels steady.
* **Optional End frame (State B):** If you want a specific visual change (e.g., tear droplets forming and sliding down, or a pathway glowing brighter), generate a second matching frame with the exact same layout and only that one element updated. Keeping the layout identical prevents the video model from warping text labels.


2. **Pass the frame(s) into Veo 3.1 (Image-to-Video)**
* Upload the start frame (and optional end frame) into Veo 3.1 (via **Flow** or **Gemini**).
* Keep the **camera locked** so textbook labels stay crisp and legible, and describe *only* the motion of the signals and fluid.


3. **Use a focused motion prompt**
> *"Static, locked-off educational vector diagram on a soft cream background. Keep all labels, outlines, and brain anatomy completely still and sharp. Smoothly animate glowing teal light pulses traveling from the retina along the optic nerve through the optic chiasm to the visual cortex. Then animate smooth magenta light pulses traveling from the brainstem along the facial nerve to the lacrimal gland, causing gentle translucent tear droplets to form and flow downward. Minimalist, clean scientific explainer animation, 60fps smooth motion, no camera shake."*


4. **Control the pacing (for ConceptBook chapters)**
* Generate short **4–8 second** clips per mechanism (e.g., Clip 1: dry eye upon waking; Clip 2: parasympathetic signal activation during meditation; Clip 3: tear film restoration) and stitch them together in a lightweight editor or embed them as looping `<video>`/`GIF` elements in your web chapters.



If you'd like, I can generate an **end-frame** illustration matching `@textbook_scientific_diagram` (showing the active teal/magenta pathways and tear release) so you have a ready-to-animate start/end pair.


## How to use Google Flow 

**Google Flow** is Google’s AI filmmaking and video-creation workspace (available on the web at **flow.google** and via the Android app) built to combine Google's generative models—**Veo 3.1** for video and native audio, **Imagen 4** for image assets, and **Gemini Omni** for conversational editing—into a single project-based studio. Rather than being a simple one-off prompt box, it lets you organize projects, keep visual assets consistent across shots, and stitch clips together inside a **Scene Builder**.

Anyone 18+ with a Google account in a supported region can try it with a free daily credit allowance (50 credits/day), while a **Google AI Pro or Ultra** subscription unlocks higher monthly credits and full Veo 3.1 features.

### How to Use Flow to Animate Your Diagram Frames

To animate the start/end eye-anatomy diagrams we just created:

1. **Open Flow and start a project**
* Go to **flow.google**, sign in with your Google account, and click **New Project**.


2. **Switch to "Frames to Video"**
* At the bottom right of the prompt box, select **Video** and choose **Frames** (instead of loose references/"Ingredients"). This tells Flow to lock your uploaded images as the exact first and last frames.


3. **Upload your Start and End frames**
* Drag your **original clean diagram** into the **Initial Frame** slot.
* Drag the **glowing active-pathway diagram** into the **Final Frame** slot.


4. **Choose your model & aspect ratio**
* Set the orientation to **Horizontal (16:9)** to match your diagrams.
* Select **Veo 3.1 - Quality** (best for keeping text labels sharp and steady) or **Veo 3.1 - Fast** (uses fewer credits for quick drafts).


5. **Paste your motion prompt and generate**
* Use the locked-off prompt from earlier describing only the pulsing teal/magenta signals and flowing tears, then click the **Submit/Arrow** button.


6. **Extend or assemble in Scene Builder**
* Once the clip renders, review the text labels and transitions. If you want a longer sequence (individual clips are short, typically under 10 seconds), add the clip to **Scene Builder** and use the **`+` → Extend** button to continue from its last frame—then export the finished clip for your ConceptBook chapters.



*(Tip: You can also keep Flow's other two core modes in mind for future projects: **Text-to-Video** for generating scenes from scratch, and **Ingredients-to-Video** for combining up to three separate reference images—like a character, prop, and background—into one shot.)*