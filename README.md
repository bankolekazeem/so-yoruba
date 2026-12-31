# Sọ Yorùbá

A game that helps toddlers learn their first Yoruba words: animals, food and body parts. No ads, no tracking, works offline.

Parents record the words in their own voices. Recordings stay on the device unless a parent turns on Family voices or sends them. Family voices puts locked copies online, in a public place. The details are below.

## Privacy: what happens to your recordings

**What is recorded.** The microphone is used only after you tap Record on the parents page. The game keeps a short, trimmed sound clip for each word, sentence or phrase, marked Dad or Mom. You can also add a sound file yourself.

**Where it is kept.** Clips and spelling changes are saved in the browser's storage on that device. If you do nothing else, they are not uploaded.

**What is uploaded, and when.** Nothing, unless a parent pastes a GitHub key and turns on "Make this the recording phone" under Family voices. From then on, that phone uploads every clip and spelling change already on it, then each new one about 15 seconds after you make it. They go to a separate public repository (an online folder) on GitHub, called `so-yoruba-voices`. Devices that only join with the family code download clips and upload nothing.

**How it is locked.** Each clip is encrypted (scrambled) on the phone before it leaves, using a key made from your 16 character family code. The family code itself is not uploaded.

**Who could open it.**
- Anyone can download the locked files, but they need your family code to listen.
- Anyone who has the family code can listen. The "Share with our voices" link contains the code, so send it only to people you trust. You can start a new code for later recordings, but anyone who already downloaded the old locked files can still open them with the old code.
- Some details are not locked: anyone can see which words were recorded, whether by Dad or Mom, and when they were uploaded.
- "Send voices" makes a file that is not locked. It goes only where you send it, and anyone who has the file can listen.

**How to delete it.**
- To stop uploads, tap "Turn off here" on the recording phone. This does not delete the copies already online.
- To clear the online copies, open "Delete our voices online" on the recording phone. "Start a new code" puts the same recordings back, locked with a new code. "Delete online voices" leaves the family page empty. Both keep every recording on your devices.
- GitHub can keep old locked copies for a while, for anyone who knows their exact address. To remove those too, delete the whole `so-yoruba-voices` repository on GitHub. Recording a word again, or deleting single files, leaves the older locked copies in its history. Copies that someone already downloaded cannot be removed.
- To replace a clip on a device, record the word again. The game never deletes a recording from a device. Clearing this website's data in the browser settings erases every recording on that device, so be sure first.

- `index.html` is the whole game
- `sw.js` keeps it working offline
- `CHANGELOG.md` lists what changed in each version

Version numbers go up in sequence: 0.00, 0.01, 0.02. Change the number at the bottom of the parents page in `index.html` and add an entry to the change log each time.

Copyright Kazeem. All rights reserved.
The Andika font is by SIL, under the SIL Open Font License.
