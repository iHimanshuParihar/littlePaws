import { Injectable, OnInit } from '@angular/core';
import { AngularFireAuth } from '@angular/fire/compat/auth';
import { MatSnackBar } from '@angular/material/snack-bar';
import { Router } from '@angular/router';
import { BehaviorSubject, Subject } from 'rxjs';
import { AngularFirestore } from '@angular/fire/compat/firestore';
import { getAuth } from 'firebase/auth';

// import { NavBarComponent } from '../components/nav-bar/nav-bar.component';
// import { SignUpComponent } from '../components/sign-up/sign-up.component';

@Injectable({
  providedIn: 'root',
})
export class AuthService implements OnInit {
  isLoading: Subject<Boolean> = new BehaviorSubject<Boolean>(false);
  isLogged: Subject<Boolean> = new BehaviorSubject<Boolean>(
    Boolean(
      localStorage.getItem('token') && localStorage.getItem('isEmailVerified')
    )
  );

  auth = getAuth();
  user = this.auth.currentUser?.uid;
  currentUserID: Subject<String> = new BehaviorSubject<String>(
    String(this.user)
  );
  constructor(
    private fireauth: AngularFireAuth,
    private router: Router,
    private _snackBar: MatSnackBar,
    private fStore: AngularFirestore
  ) { }

  ngOnInit() {
    this.isLogged.next(
      Boolean(
        localStorage.getItem('token') && localStorage.getItem('isEmailVerified')
      )
    );
    console.log('auth', this.isLogged);
  }

  openSnackBar(message: any) {
    this._snackBar.open(message, 'Cancel', {
      duration: 3000,
    });
  }

  getEmail() {
    if (localStorage.getItem('isDemoMode') === 'true') {
      return localStorage.getItem('email') || 'demo@littlepaws.com';
    }
    return localStorage.getItem('email') || getAuth().currentUser?.email;
  }

  demoLogin() {
    localStorage.setItem('isDemoMode', 'true');
    localStorage.setItem('isUserLoggedIn', 'true');
    localStorage.setItem('token', 'true');
    localStorage.setItem('isEmailVerified', 'true');
    localStorage.setItem('uid', 'demo-user');
    localStorage.setItem('email', 'demo@littlepaws.com');
    this.currentUserID.next('demo-user');
    this.isLoading.next(false);
    this.isLogged.next(true);
    this.openSnackBar('Signed in to static Demo Mode — no backend calls');
    this.router.navigate(['/all-pets']);
  }
  // Login method
  login(email: string, password: string) {
    this.isLoading.next(true);
    this.fireauth.signInWithEmailAndPassword(email, password).then(
      (res) => {
        if (res.user?.emailVerified) {
          this.currentUserID.next(String(res.user.uid));
          localStorage.setItem('isUserLoggedIn', 'true');
          localStorage.setItem('token', 'true');
          localStorage.setItem(
            'isEmailVerified',
            String(res.user?.emailVerified)
          );
          this.router.navigate(['/all-pets']);
          this.isLoading.next(false);
          this.isLogged.next(true);
          this.fStore.collection('users').doc(res.user?.uid).set({
            uid: res.user?.uid,
            email: res.user?.email,
          });
          localStorage.setItem('uid', String(res.user?.uid));
          localStorage.setItem('email', String(res.user?.email || ''));
          localStorage.removeItem('isDemoMode');
        } else {
          this.router.navigate(['/verify-email']);
        }
      },
      (err) => {
        this.openSnackBar(err.code);
        this.isLoading.next(false);
        this.router.navigate(['/sign-up']);
      }
    );
  }

  // Register method

  register(email: string, password: string) {
    this.isLoading.next(true);
    this.fireauth.createUserWithEmailAndPassword(email, password).then(
      (res) => {
        localStorage.setItem('token', 'false');
        localStorage.setItem('isUserLoggedIn', 'false');
        localStorage.setItem('uid', String(res.user?.uid));
        this.router.navigate(['/sign-up']);
        this.sendEmailVerification(res.user);
        console.log('register', res.user);
        this.currentUserID.next(String(res.user?.uid));
        this.isLoading.next(false);
      },
      (err) => {
        this.openSnackBar(err.code);
        this.router.navigate(['/sign-up']);
        this.isLoading.next(false);
      }
    );
  }
  // Sign out
  logout() {
    const wasDemo = localStorage.getItem('isDemoMode') === 'true';
    localStorage.removeItem('uid');
    localStorage.removeItem('token');
    localStorage.removeItem('email');
    localStorage.removeItem('isDemoMode');
    localStorage.removeItem('isUserLoggedIn');
    localStorage.removeItem('isEmailVerified');
    if (wasDemo) {
      this.currentUserID.next('');
      this.isLogged.next(false);
      this.openSnackBar('Exited Demo Mode');
      this.router.navigate(['/sign-up']);
      return;
    }
    this.fireauth.signOut().then(
      () => {
        this.currentUserID.next('');
        this.isLogged.next(false);
        this.router.navigate(['/sign-up']);
      },
      (err) => {
        alert(err.message);
        this.router.navigate(['/home']);
      }
    );
  }

  //Forgot password
  forgotPassword(email: string) {
    this.isLoading.next(true);
    this.fireauth.sendPasswordResetEmail(email).then(
      () => {
        this.router.navigate(['/verify-email']);
        this.isLoading.next(false);
      },
      (err) => {
        this.isLoading.next(false);
        alert(err.message);
      }
    );
  }

  // Email verification
  sendEmailVerification(user: any) {
    user.sendEmailVerification().then(
      (res: any) => {
        this.router.navigate(['/verify-email']);
      },
      (err: any) => {
        alert(err.message);
      }
    );
  }
}
