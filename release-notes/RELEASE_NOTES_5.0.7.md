# Release Notes 5.0.7

<en-GB>
- Fixed fatal crash (`IncompatibleClassChangeError`) when taking photos with geolocation enabled on Android.
- Added 300s foreground service grace period and persistent photo checkpoint recovery so taking photos never resets the walk back to the start.
- Added end-of-track fallback so final gallery prompts still trigger if an audio file finishes before its configured timestamp.
- Hardened location permission and camera cancellation handling during walks.
</en-GB>

<de-DE>
- Schwerwiegenden Absturz (`IncompatibleClassChangeError`) beim Fotografieren mit Standortfreigabe unter Android behoben.
- 300-Sekunden-Foreground-Service-Toleranz und automatische Wiederherstellung nach dem Fotografieren ergänzt, damit Walks nach dem Foto nicht mehr zum Start zurückspringen.
- Track-Ende-Fallback ergänzt, damit finale Galerie-Prompts auch dann erscheinen, wenn eine Audiodatei vor dem konfigurierten Zeitstempel endet.
- Fehlerbehandlung bei abgelehnter Standortfreigabe und abgebrochener Kamera verbessert.
</de-DE>

<es-419>
- Corregido el cierre inesperado (`IncompatibleClassChangeError`) al tomar fotos con geolocalización en Android.
- Añadido margen de 300 s en primer plano y recuperación de estado tras la cámara para que las caminatas no vuelvan al inicio.
- Añadido respaldo al finalizar el audio para mostrar la galería incluso si la pista termina antes del tiempo configurado.
- Mejorado el manejo de permisos de ubicación y cancelación de cámara.
</es-419>

<fr-FR>
- Correction du plantage (`IncompatibleClassChangeError`) lors de la prise de photo avec géolocalisation sur Android.
- Ajout d'un délai de grâce de 300 s en avant-plan et d'une reprise après photo pour éviter le retour au début de la marche.
- Ajout d'un secours en fin de piste pour ouvrir la galerie même si l'audio se termine avant l'horodatage prévu.
- Gestion renforcée des permissions de localisation et de l'annulation de la caméra.
</fr-FR>

<it-IT>
- Risolto il crash (`IncompatibleClassChangeError`) durante lo scatto delle foto con geolocalizzazione su Android.
- Aggiunta tolleranza di 300 s in foreground e ripristino dopo la fotocamera per evitare il ritorno all'inizio della camminata.
- Aggiunto fallback a fine traccia per aprire la galleria anche se l'audio termina prima del timestamp previsto.
- Migliorata la gestione dei permessi di posizione e dell'annullamento della fotocamera.
</it-IT>

<ro>
- Remediată eroarea critică (`IncompatibleClassChangeError`) la fotografierea cu geolocalizare pe Android.
- Adăugată toleranță de 300 s în prim-plan și recuperare după cameră pentru ca plimbările să nu mai revină la început.
- Adăugat mecanism de rezervă la finalul pistei audio pentru afișarea galeriei chiar dacă fișierul se termină înaintea marcajului de timp.
- Îmbunătățită gestionarea permisiunilor de localizare și a anulării camerei.
</ro>
