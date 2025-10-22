  export function validateEmail (email: string){

  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

  export function validatePassword (password: string){
   return /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[\W_]).{8,}$/.test(password);
  }