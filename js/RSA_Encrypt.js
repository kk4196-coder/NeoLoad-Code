// RSA Password Encryption and Base64 Encoding
var pass = context.variableManager.getValue("LIMS_PWD");
// Public key boundaries: Left = -----BEGIN PUBLIC KEY----- | Right = -----END PUBLIC KEY-----
var pubKeyPEM = context.variableManager.getValue("c_publicKey");
var pubKeyClean = pubKeyPEM
    .replace("-----BEGIN PUBLIC KEY-----", "")
    .replace("-----END PUBLIC KEY-----", "")
    .replace(/(\r\n|\r)/gm, "");
var keySpec = new java.security.spec.X509EncodedKeySpec(java.util.Base64.getDecoder().decode(pubKeyClean));
var kf = java.security.KeyFactory.getInstance("RSA");
var pubKey = kf.generatePublic(keySpec);
var cipher = javax.crypto.Cipher.getInstance("RSA/ECB/PKCS1Padding");
cipher.init(javax.crypto.Cipher.ENCRYPT_MODE, pubKey);
var encryptedBytes = cipher.doFinal(new java.lang.String(pass).getBytes("UTF-8"));
var encryptedBase64 = java.util.Base64.getEncoder().encodeToString(encryptedBytes);
context.variableManager.setValue("pwd_lwent", encryptedBase64);
logger.debug("Pwd Transmitter: "+encryptedBase64);
