const core = require('@actions/core');
const github = require('@actions/github');
const exec = require('child_process').exec;
function run(){
    //1. getinput value
    const bucket = core.getInput('bucket', {required: true});
    const bucketRegion = core.getInput('bucket-region', {required: false});
    const distFolder = core.getInput('dist-folder', {required: true});

    // 2. upload to s3
    const s3Uri = `s3://${bucket}`
    exec(`aws s3 sync ${distFolder} ${s3Uri} --region ${bucketRegion}`);

    const websiteUrl = `https://${bucket}.s3-website-${bucketRegion}.amazonaws.com`;
    core.setOutput('website-url', websiteUrl);

}

run();  