var assert = require("assert");
var path = require("path");
var { spawnSync } = require("child_process");

var good1 = "arn:aws:s3:::abc";
var good2 = "arn:aws:iam::123456789012:user/test";
var link1 = "https://s3.console.aws.amazon.com/s3/buckets/abc\n";
var link2 = "https://console.aws.amazon.com/iam/home?#/users/test\n";

for (const script of ["link2aws", "link2aws.js"]) {
    const run = (...args) =>
        spawnSync(
            process.execPath,
            [path.join(__dirname, "..", script), ...args],
            { encoding: "utf8" },
        );

    describe(`command line: ${script}`, function () {
        it("should exit with 0 if all ARNs are ok", function () {
            var result = run(good1, good2);
            assert.equal(result.status, 0);
            assert.equal(result.stdout, link1 + link2);
            assert.equal(result.stderr, "");
        });

        it("should exit with 1 if some ARNs fail, but still convert the others", function () {
            var result = run(good1, "foo", good2);
            assert.equal(result.status, 1);
            assert.equal(result.stdout, link1 + link2);
            assert.notEqual(result.stderr, "");
        });

        it("should exit with 1 if all ARNs fail", function () {
            var result = run("foo", "bar");
            assert.equal(result.status, 1);
            assert.equal(result.stdout, "");
            assert.notEqual(result.stderr, "");
        });
    });
}
