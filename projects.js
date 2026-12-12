const portfolioProjects = [
  {
    id: 'exod', group: 'websites', name: 'e-exodikastikos', label: 'ΡΥΘΜΙΣΗ ΟΦΕΙΛΩΝ', status: 'Δημόσια ιστοσελίδα',
    image: 'assets/work-exod.webp', url: 'https://e-exodikastikos.gr/',
    description: 'Ο οδηγός και ο προέλεγχος δίνουν στον επισκέπτη σαφή επόμενα βήματα, από την πρώτη ενημέρωση για τον εξωδικαστικό μηχανισμό μέχρι την επικοινωνία.'
  },
  {
    id: 'unc', group: 'apps', name: 'UNC', label: 'ΝΑΥΤΙΛΙΑΚΕΣ ΔΙΑΔΙΚΑΣΙΕΣ', status: 'Σε ανάπτυξη',
    image: 'assets/work-unc.webp', url: 'unc.html', action: 'Παρουσίαση του UNC ↗',
    description: 'Εσωτερική εφαρμογή της Union Commercial Incorporated για τη διαχείριση του στόλου, των πληρωμάτων και των εργασιών του γραφείου.'
  },
  {
    id: 'foodies', group: 'apps', name: 'Foodies', label: 'ΠΑΡΑΓΓΕΛΙΕΣ ΦΑΓΗΤΟΥ', status: 'GitHub',
    image: 'assets/work-foodies.webp', url: 'foodies.html', action: 'Παρουσίαση του Foodies ↗',
    repository: 'https://github.com/UltraDeveloper7/Foodies',
    description: 'Εφαρμογή παραγγελιών εμπνευσμένη από το efood, με αναζήτηση καταστημάτων, μενού, καλάθι και ιστορικό παραγγελιών.'
  },
  {
    id: 'logismos', group: 'websites', name: 'e-logismos', label: 'ΛΟΓΙΣΤΙΚΟ ΓΡΑΦΕΙΟ', status: 'WordPress · Δοκιμαστική έκδοση',
    image: 'assets/work-logismos.webp', url: 'elogismos.html', action: 'Προβολή επανασχεδιασμού ↗',
    description: 'Επανασχεδιασμός με έμφαση στην παρουσίαση των υπηρεσιών, στα δύο γραφεία και στο αίτημα συνάντησης.'
  },
  {
    id: 'marathonio', group: 'apps', name: 'Μαραθώνειο', label: 'ΔΙΑΧΕΙΡΙΣΗ ΡΑΝΤΕΒΟΥ', status: 'Πρωτότυπο εφαρμογής',
    image: 'assets/work-marathonio.webp', url: 'marathonio.html', action: 'Άνοιγμα δείγματος ↗',
    description: 'Σχεδιασμός για τη γραμματεία πολυϊατρείου. Δείτε ένα δείγμα του ημερολογίου και της διαχείρισης ραντεβού με συνθετικά στοιχεία.'
  },
  {
    id: 'portfolio', group: 'websites', name: 'My Portfolio', label: 'ΠΡΟΣΩΠΙΚΟ PORTFOLIO', status: 'GitHub',
    image: 'assets/work-github.webp', url: 'https://ultradeveloper7.github.io/My-Portfolio/', action: 'Άνοιγμα portfolio ↗',
    repository: 'https://github.com/UltraDeveloper7/My-Portfolio',
    description: 'Το προσωπικό portfolio του Κωνσταντίνου Τουτούνα με έργα σε AI, 3D ανακατασκευή και ανάπτυξη λογισμικού.'
  }
];

const demoProjects = [
  {
    id: 'topos', name: 'TOPOS Architecture', short: 'TOPOS', label: 'ΑΡΧΙΤΕΚΤΟΝΙΚΟ STUDIO',
    title: 'Χώρος, φως και υλικά.',
    description: 'Portfolio αρχιτεκτονικού γραφείου με φίλτρα έργων και σημειώσεις για τη σχέση των κτιρίων με το τοπίο.',
    intro: 'Κατοικίες και χώροι φιλοξενίας με έμφαση στη σκιά, στα φυσικά υλικά και στη σχέση του κτιρίου με το τοπίο.',
    image: 'assets/house.webp', alt: 'Κατοικία από ασβεστόλιθο και ξύλο σε μεσογειακό τοπίο',
    items: [
      ['Κατοικίες','Κατοικία στον ελαιώνα','assets/house.webp','Η χαμηλή πετρόχτιστη κατοικία αφήνει τις ελιές να ορίζουν τη σκιά και τη θέα από το καθιστικό.'],
      ['Φιλοξενία','Περίπτερο στο Αιγαίο','assets/stay.webp','Μια στενή διαδρομή οδηγεί από τον λευκό τοίχο στην επιφάνεια του νερού και στη θέα του ορίζοντα.']
    ]
  },
  {
    id: 'neron', name: 'NÉRON Retreat', short: 'NÉRON', label: 'BOUTIQUE ΦΙΛΟΞΕΝΙΑ',
    title: 'Μια διαμονή πάνω από το Αιγαίο.',
    description: 'Παρουσίαση καταλύματος με επιλογή δωματίου και διάρκεια διαμονής πριν από τη σύνοψη.',
    intro: 'Δωμάτια με θέα στη θάλασσα και μια βεράντα για το απόγευμα.',
    image: 'assets/stay.webp', alt: 'Πισίνα με θέα στο Αιγαίο δίπλα σε κυκλαδίτικο κτίριο',
    items: [['Δωμάτιο με θέα','Για δύο επισκέπτες που θέλουν τη θάλασσα μπροστά τους.'],['Σουίτα με βεράντα','Για δύο επισκέπτες με περισσότερο χώρο για απογευματινή ξεκούραση.']]
  }
];

const estateProjects = [
  {
    id: 'tetragona', name: 'Τετράγωνα', label: 'ΑΝΑΖΗΤΗΣΗ ΚΑΤΟΙΚΙΑΣ', status: 'Διαδραστικό πρωτότυπο',
    url: 'estate.html?site=tetragona', action: 'Δοκιμάστε την αναζήτηση ↗',
    description: 'Φίλτρα αγοράς ή ενοικίασης, καρτέλες με τιμή και τετραγωνικά, και αποθήκευση αγαπημένων στη συσκευή.'
  },
  {
    id: 'thea', name: 'Θέα', label: 'ΕΠΙΛΕΓΜΕΝΑ ΑΚΙΝΗΤΑ', status: 'Διαδραστικό πρωτότυπο',
    url: 'estate.html?site=thea', action: 'Δείτε τη συλλογή ↗',
    description: 'Μικρή συλλογή ακινήτων με μεγάλες φωτογραφίες, περιγραφή του χώρου και ξεχωριστή σελίδα ανά κατοικία.'
  }
];
