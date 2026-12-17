export const NOTES = [
  {
    slug: 'meal-sync',
    project: 'better-life',
    topic: 'Mobile development',
    title: 'What happens when a meal syncs twice?',
    summary: 'Following a journal entry from React Native to PostgreSQL when requests arrive out of order.',
    sections: [
      {
        heading: 'One meal, two edits',
        text: 'Imagine logging a sandwich at 12:05 and correcting the portion at 12:07. The first request stalls. The correction reaches the server first, then the phone retries the original entry. Saving whichever request arrives last would quietly undo the correction.',
      },
      {
        heading: 'Carry the identity through the API',
        text: 'Better Life sends the entry ID and edit time with the meal. The Express handler validates the payload and gets the user ID from the session. The repository can now ask two separate questions. Does this entry belong to this user? Is the incoming version newer?',
        example: '12:07  Updated portion arrives   → save\n12:05  Original entry retries    → keep 12:07\n12:07  Same edit retries         → no change',
      },
      {
        heading: 'Keep the check next to the write',
        text: 'The Drizzle upsert checks the owner and timestamp in the conflict clause. That closes the gap between reading a row and updating it. When the stored version is newer, the API returns it to the client. This design still depends on sensible device timestamps. Two devices with different clocks are an important test case.',
      },
    ],
  },
  {
    slug: 'camera-services',
    project: 'camhub',
    topic: 'Backend systems',
    title: 'A camera process can run without a picture',
    summary: 'How CamHUB groups service startup and where a port check stops being useful.',
    sections: [
      {
        heading: 'One action, several outcomes',
        text: 'CamHUB starts several Windows processes from a single control. That is convenient at startup, but it creates a question for the dashboard. What should it show when only two out of three services are reachable?',
      },
      {
        heading: 'Keep a status for each service',
        text: 'The Python process manager reads the service configuration. The interface talks to it through /api/services/* and can check ports individually. Here is an example of how I would read a partial startup.',
        example: '8080   accepting connections\n8081   waiting for listener\n8082   accepting connections',
      },
      {
        heading: 'Check the next link',
        text: 'A listener can accept connections while the camera upstream has stopped sending frames. I would investigate port 8081 first, then open the live view to check the two reachable services. A useful next step would be a timestamp for the most recent decoded frame. That would help distinguish a frozen image from a service that never started.',
      },
    ],
  },
  {
    slug: 'cafe-checkout',
    project: 'pos-cafe',
    topic: 'Databases',
    title: 'From Java Swing to a checkout that can retry',
    summary: 'Why the café needs a way to recognize the same purchase after a lost response.',
    sections: [
      {
        heading: 'The second click',
        text: 'Working on the Java Swing and Express versions of NomCherry made me think about when a sale is complete. Suppose a cashier sells two coffees. The database commits the order but the browser never receives a receipt. The cashier clicks again.',
      },
      {
        heading: 'Give the purchase a stable key',
        text: 'The web version can associate a checkout key with the completed order. A retry carries the same key and the same cart. The server can recover the previous receipt. If the cart changes under that key, the controller reports a conflict.',
        example: 'Key A   2 coffees    → create order\nKey A   2 coffees    → return receipt\nKey A   3 coffees    → conflict',
      },
      {
        heading: 'Test the stock, too',
        text: 'I would start with ten portions at one branch and five at another. After the first sale and its retry, the first branch should have eight left and the other should still have five. Checking both branches catches an error that a correct-looking receipt could hide.',
      },
    ],
  },
  {
    slug: 'cifar-features',
    project: 'cifar10-cnn-svm',
    topic: 'Machine learning',
    title: 'What grayscale added to CIFAR-10 classification',
    summary: 'Using CNN features from three versions of an image to train one SVM.',
    sections: [
      {
        heading: 'Separate the two jobs',
        text: 'In this experiment the CNN extracts features from an image. The SVM uses those features to assign a class. With the two jobs separated, I could change the representation passed to the classifier and measure how the result changed.',
      },
      {
        heading: 'Keep the same test set',
        text: 'I compared features from the original RGB images with a combined set that also included two grayscale versions. Both runs used 10,000 CIFAR-10 test images.',
        example: 'RGB features                 93.20%\nRGB + two grayscale views    95.14%\nDifference                   +1.94 percentage points',
      },
      {
        heading: 'What the result leaves open',
        text: 'The combined features improved accuracy on this test set. The comparison cannot tell me how much each grayscale version contributed. I would run each one separately with RGB features and compare those results, along with feature extraction time, before choosing a version for an application.',
      },
    ],
  },
];
