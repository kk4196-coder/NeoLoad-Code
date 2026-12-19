# NeoLoad - Custom JavaScript

This repository contains JavaScript examples intended for use with NeoLoad. The scripts use NeoLoad's `context` and `logger` objects and may also rely on Java classes available in the NeoLoad scripting environment. Review and configure variable names and environment-specific values before using them in a test.

## Scripts

| File | Purpose |
| --- | --- |
| [`js/PrintVariables.js`](js/PrintVariables.js) | Reads the current virtual-user iteration and the `Uname` and `key_Issue` variables, then appends them with a timestamp to `C:\\KK\\NeoLoadOutput\\Output.txt`. Creates the output directory if needed and locks the output file while writing. |
| [`js/RSA_Encrypt.js`](js/RSA_Encrypt.js) | Reads `LIMS_PWD` and the PEM public key from `c_publicKey`, encrypts the password using RSA PKCS#1 v1.5 padding, Base64-encodes the result, and stores it in `pwd_lwent`. It also writes the encrypted value to the debug log. |
| [`js/Qumas_RSA_Encrypt.js`](js/Qumas_RSA_Encrypt.js) | Reads `pwdVAL`, constructs an RSA public key from the configured modulus and exponent, encrypts the password with Java's RSA provider, Base64-encodes it, and stores the result in `encryptedPassword`. The provider supplies secure randomness for PKCS#1 padding; the script does not log the plaintext password. |
| [`js/OKTA_Token_Processing.js`](js/OKTA_Token_Processing.js) | Removes whitespace from `C_StateTokenId` and stores the result in `C_StateTokenId_2`. It also replaces literal `\\x2D` sequences with hyphens in `C_State_Id` and stores the result in `C_State_Id_2`. |

## Usage notes

- Configure the referenced NeoLoad variables and public-key values in your test environment. Never commit actual passwords, private keys, or other secrets.
- `PrintVariables.js` writes usernames and issue keys to a local filesystem path; ensure the path exists or is writable by the NeoLoad process, and treat the output file as potentially sensitive.
- `RSA_Encrypt.js` writes the encrypted password to the debug log. Avoid logging sensitive values where logs may be broadly accessible.
- `Qumas_RSA_Encrypt.js` contains a configured RSA modulus. Its matching private key must be held by the receiving system. The modulus provided is 512 bits, which is not considered secure by modern standards; replace it with a compatible key of at least 2048 bits if the receiving system supports it.
- RSA encryption must match the receiving system's expected padding, encoding, and key format.
