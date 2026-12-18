// Code 1: Remove whitespace from the captured Okta stateToken
var token = context.variableManager.getValue("C_StateTokenId");
token = token.replace(/\s/g, "");
context.variableManager.setValue("C_StateTokenId_2",token);
// Code 2: Replace encoded hyphens (\x2D) with regular hyphens (-) in the Okta State ID
var originalvalue = context.variableManager.getValue("C_State_Id");
while (originalvalue.includes("\\x2D")){
    originalvalue = originalvalue.replace("\\x2D","-");
}
context.variableManager.setValue("C_State_Id_2",originalvalue);
