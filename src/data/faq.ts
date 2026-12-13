export interface FaqItem {
  id: string
  question: string
  answer: string
}

export const FAQ_ITEMS: FaqItem[] = [
  {
    id: 'is-free',
    question: 'Is Old School free?',
    answer:
      'Yes. Old School is available as a direct Android APK download from this official page, with all six classic games included in a single app — no separate purchase for each game.',
  },
  {
    id: 'works-offline',
    question: 'Does it work offline?',
    answer:
      'Yes. Old School is designed to work offline—solo sessions, local pass-and-play matches, player profiles, scores, achievements, and match history all run directly on your device without internet access.',
  },
  {
    id: 'play-with-friends',
    question: 'Can I play with friends?',
    answer:
      'Yes. You can play together on a single phone using local pass-and-play multiplayer, or connect multiple Android devices nearby using LAN multiplayer over Wi-Fi or a mobile hotspot.',
  },
  {
    id: 'lan-internet',
    question: 'Does LAN multiplayer require internet?',
    answer:
      'No. LAN multiplayer communicates over your local Wi-Fi network or a phone’s personal hotspot, so friends in the same room can connect and play even when there is no internet connection.',
  },
  {
    id: 'install-apk',
    question: 'How do I install the APK?',
    answer:
      'Download the official Old School APK from the Download section above, open the file from your browser downloads or Android file manager, allow installation from that source if Android prompts you, and confirm to install and launch Old School.',
  },
  {
    id: 'update-app',
    question: 'How do I update the application?',
    answer:
      'When a new version is published in the Download section, download the updated APK and open it on your Android device. Android verifies the matching digital signature and installs the update over your existing app without erasing your local profiles or match history.',
  },
]
