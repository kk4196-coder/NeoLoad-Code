var iteration = context.currentVU.getCurrentIteration();
var istDate = new Date();
var username = context.variableManager.getValue("Uname");
var rtmKey = context.variableManager.getValue("key_Issue");
var outputDir = new java.io.File("C:\\KK\\NeoLoadOutput");
if (!outputDir.exists()) {
    var created = outputDir.mkdirs();
    if (!created) {
        throw new Error("Unable to create folder: " + outputDir.getAbsolutePath() + ". Check folder permissions.");
    }
}
var outputFile = new java.io.File(outputDir, "Output.txt");
var fileStream = new java.io.FileOutputStream(outputFile, true);
var channel = fileStream.getChannel();
var lock = channel.lock();
try {
    var writer = new java.io.OutputStreamWriter(fileStream);
    writer.write("Output: " + iteration + " Time: " + istDate + ", Logged In: " + username + ", RTM: " + rtmKey);
    writer.write(java.lang.System.lineSeparator());
    writer.flush();
} finally {
    lock.release();
    channel.close();
    fileStream.close();
}
logger.info("Output saved at: " + outputFile.getAbsolutePath());
