# CipherStack – Node-Based Cascade Encryption Builder

A highly polished, production-ready frontend application where users visually build a cascade encryption pipeline by stacking cipher nodes. Built for the VYRO Hackathon (Frontend Track, Hard difficulty).

## 🚀 Live Output & Execution
This app fulfills ALL challenge requirements:
- **Minimum 3 Configurable Ciphers:** 6 fully configurable ciphers, plus 3 bonus config-free ciphers.
- **Round-Trip Correctness:** Every cipher has a verified mathematical inverse. Any text run through `Encrypt` can be run backwards (`Decrypt`) to accurately retrieve the original plaintext — character by character, perfectly preserving cases and punctuation.
- **Node Pipeline:** Enforces a minimum of 3 nodes to run. Features a fully drag-and-drop sortable interface.
- **Intermediate Visibility:** See exactly what each node received as input and what it produced as output.
- **Advanced Features Included:** Undo/Redo history, JSON Import/Export, Animated interactions, 5 Loadable Preset Test Cases, Local Dark/Light Theme.

## 🛠 Tech Stack
- **Framework:** React 18
- **Language:** TypeScript
- **Styling:** Tailwind CSS (v4) with custom CSS variables for a rich Dark/Light mode theme.
- **State Management:** Zustand (Handling pipeline state, I/O nodes, and Undo/Redo history).
- **Drag & Drop:** `@dnd-kit`
- **Icons:** `lucide-react`

## 📦 Setup Instructions

1. **Install Dependencies:**
   ```bash
   npm install
   ```

2. **Run the Development Server:**
   ```bash
   npm run dev
   ```

3. Open `http://localhost:5173` in your browser.

## 🗂 Implemented Ciphers

| Cipher Type | Configurable? | Description |
|---|---|---|
| **Caesar** | Yes | Shifts letters by N positions in the alphabet. Preserves non-alpha chars. |
| **XOR** | Yes | XORs each character with a repeating key string, outputting continuous hex strings over nodes. |
| **Vigenère** | Yes | Polyalphabetic substitution using a keyword. Preserves non-alpha chars. |
| **Rail Fence** | Yes | Zigzag transposition cipher across N rails. |
| **Substitution** | Yes | Uses a custom 26-character alphabet to substitute all A-Z characters. |
| **Columnar Transposition** | Yes | Rearranges text into rows and reads them back using alphabetic column order based on a keyword. |
| **Base64** | Bonus | Encodes text to Base-64 format. Full UTF-8 support. |
| **Reverse** | Bonus | Reverses the entire string. Self-inverse. |
| **ROT13** | Bonus | Rotates each letter exactly 13 positions. Self-inverse. |

## 🧪 Testing the Pipeline Correctness
To verify that the reverse-pipeline logic correctly computes inverses for 100% round-trip accuracy, use the **Presets** dropdown at the top.

1. Click **Presets** and select one of the test cases.
2. Click **Encrypt** to see the pipeline run forward.
3. Scroll to the **Output Panel**, click **Copy** on the final ciphertext.
4. Toggle the mode to **Decrypt**.
5. Paste the ciphertext into the **Ciphertext** input at the top.
6. Click **Decrypt**.
7. Scroll to the **Output Panel** — the result will be identical to the original input text.

## 🖥 File Structure Highlights
- `/src/ciphers/`: All pure algorithm functions separated perfectly modularly. `index.ts` is the central cipher registry.
- `/src/store/pipelineStore.ts`: Global application state, including pipeline execution logic and time-travel history.
- `/src/components/`: Reusable React components for UI building (TopBar, Sidebar, Pipeline, OutputPanel, etc.).
