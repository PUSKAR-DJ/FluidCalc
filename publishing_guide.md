# FluidCalc Publishing Guide

This guide details how to build and package your calculator application into a standalone Android installer (`.apk`) using **EAS (Expo Application Services)** completely for free. You can host this APK on GitHub Releases for public download.

---

## Prerequisites
1. **Expo Account:** Sign up for a free developer account at [expo.dev](https://expo.dev).
2. **EAS CLI:** Install the command-line utility globally on your machine:
   ```bash
   npm install -g eas-cli
   ```

---

## Step 1: Login to your Expo Account
Open your terminal in the project directory (`FluidCalc/`) and log in:
```bash
npx expo login
```
*Enter your Expo username/email and password when prompted.*

---

## Step 2: Initialize EAS Project
Bind your local repository to your Expo dashboard:
```bash
eas project:init
```
*If prompted to associate the project, select **Yes**.*

---

## Step 3: Configure EAS Build Profiles
Make sure you have an `eas.json` file in your project root with the following configuration to enable **free APK builds**:
```json
{
  "cli": {
    "version": ">= 10.0.0"
  },
  "build": {
    "development": {
      "developmentClient": true,
      "distribution": "internal"
    },
    "preview": {
      "android": {
        "buildType": "apk"
      }
    },
    "production": {}
  },
  "submit": {
    "production": {}
  }
}
```

---

## Step 4: Run the APK Build
Compile your project into an installable `.apk` file using Expo's cloud build servers:
```bash
eas build --platform android --profile preview
```
1. **Keystore Configuration:** When asked to generate a new Keystore, select **Yes**.
2. **Cloud Build:** EAS will build the app in the cloud (takes about 3 to 10 minutes depending on queue size).
3. **Download Link:** When complete, the terminal will print a direct URL to download your standalone `.apk` file.

---

## Step 5: Distribute on GitHub Releases
To share the app with others without publishing to the Google Play Store:
1. Push your code to your GitHub repository.
2. Navigate to your repository page and click **Releases** -> **Draft a new release**.
3. Select a version tag (e.g. `v1.0.0`) and enter a title.
4. Drag and drop your compiled `.apk` file into the upload box.
5. Publish the release. Anyone visiting your GitHub page will be able to download and run the calculator on their Android phone!
