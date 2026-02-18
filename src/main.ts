

import { bootstrapApplication } from '@angular/platform-browser';
import { appConfig } from './app/app.config';
import { AppComponent } from './app/app';
import { initializeApp } from 'firebase/app';
import { firebaseConfig } from './app/config/firebase.config'; 


initializeApp(firebaseConfig);


bootstrapApplication(AppComponent, appConfig)
  .catch((err) => console.error(err));