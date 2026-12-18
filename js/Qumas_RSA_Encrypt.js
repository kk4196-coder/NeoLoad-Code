// Qumas RSA password encryption using Java's cryptographic provider.
// The provider supplies cryptographically secure randomness for PKCS#1 padding.
var plainPwd = context.variableManager.getValue("pwdVAL");
var modulusHex = "AC317A8DAC1E0607480D174C6532F73CE8381D57F88AC2DB50B46D8432CE53A888CD688EA3EA1736BF88A0680BF20ED6D54369B010C0FFEE6B35284F1BB7319D";
var exponentHex = "010001";

var modulus = new java.math.BigInteger(modulusHex, 16);
var exponent = new java.math.BigInteger(exponentHex, 16);
var publicKeySpec = new java.security.spec.RSAPublicKeySpec(modulus, exponent);
var keyFactory = java.security.KeyFactory.getInstance("RSA");
var publicKey = keyFactory.generatePublic(publicKeySpec);
var cipher = javax.crypto.Cipher.getInstance("RSA/ECB/PKCS1Padding");
cipher.init(javax.crypto.Cipher.ENCRYPT_MODE, publicKey);

var passwordBytes = new java.lang.String(plainPwd).getBytes("UTF-8");
var encryptedBytes = cipher.doFinal(passwordBytes);
var encryptedPwd = java.util.Base64.getEncoder().encodeToString(encryptedBytes);
context.variableManager.setValue("encryptedPassword", encryptedPwd);
