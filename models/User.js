const mongoose = require('mongoose');
const crypto = require('crypto');
const ENCRYPTION_KEY = (process.env.ENCRYPTION_KEY || '32_character_random_key_here_!!!').slice(0,32);
const IV_LENGTH = 16;

function encrypt(text){
  let iv = crypto.randomBytes(IV_LENGTH);
  let cipher = crypto.createCipheriv('aes-256-cbc', Buffer.from(ENCRYPTION_KEY), iv);
  let encrypted = cipher.update(text);
  encrypted = Buffer.concat([encrypted, cipher.final()]);
  return iv.toString('hex') + ':' + encrypted.toString('hex');
}

function decrypt(text){
  try{
    let textParts = text.split(':');
    let iv = Buffer.from(textParts.shift(), 'hex');
    let encryptedText = Buffer.from(textParts.join(':'), 'hex');
    let decipher = crypto.createDecipheriv('aes-256-cbc', Buffer.from(ENCRYPTION_KEY), iv);
    let decrypted = decipher.update(encryptedText);
    decrypted = Buffer.concat([decrypted, decipher.final()]);
    return decrypted.toString();
  } catch(e){ return ''; }
}

const UserSchema = new mongoose.Schema({
  firstName: String,
  lastName: String,
  email: { type: String, unique: true },
  passwordHash: String,
  phone: String,
  address: {
    pincode: String, city: String, area: String, landmark: String, state: String, country: String
  },
  dob: Date,
  gender: String,
  profilePhoto: String,
  upiEnc: String, // encrypted UPI id
  notifications: [{ message:String, date: Date, read:Boolean }],
  wishlist: [{ platform:String, title:String, url:String, price:Number }]
});

UserSchema.methods.setUPI = function(upi){
  this.upiEnc = encrypt(upi || '');
};

UserSchema.methods.getUPI = function(){
  if(!this.upiEnc) return '';
  return decrypt(this.upiEnc);
};

module.exports = mongoose.model('User', UserSchema);