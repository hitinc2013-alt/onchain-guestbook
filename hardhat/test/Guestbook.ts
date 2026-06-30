import { describe, it, before } from "node:test";
import assert from "node:assert/strict";
import { network } from "hardhat";

describe("Guestbook 전체 테스트", () => {
  let viem: any;
  before(async () => { ({ viem } = await network.connect()); });

  it("초기 total은 0", async () => {
    const gb = await viem.deployContract("Guestbook");
    assert.equal(await gb.read.total(), 0n);
    assert.equal((await gb.read.getEntries()).length, 0);
  });

  it("sign 하면 total 증가 + 내용 저장", async () => {
    const gb = await viem.deployContract("Guestbook");
    const [w] = await viem.getWalletClients();
    await gb.write.sign(["첫 방명록"]);
    assert.equal(await gb.read.total(), 1n);
    const entries = await gb.read.getEntries();
    assert.equal(entries.length, 1);
    assert.equal(entries[0].message, "첫 방명록");
    assert.equal(entries[0].author.toLowerCase(), w.account.address.toLowerCase());
    assert.equal(entries[0].timestamp > 0n, true);
  });

  it("여러 개 누적", async () => {
    const gb = await viem.deployContract("Guestbook");
    await gb.write.sign(["a"]);
    await gb.write.sign(["b"]);
    await gb.write.sign(["c"]);
    assert.equal(await gb.read.total(), 3n);
  });

  it("빈 메시지는 거부", async () => {
    const gb = await viem.deployContract("Guestbook");
    await assert.rejects(gb.write.sign([""]));
  });

  it("280자 초과는 거부", async () => {
    const gb = await viem.deployContract("Guestbook");
    await assert.rejects(gb.write.sign(["x".repeat(281)]));
  });

  it("정확히 280자는 허용", async () => {
    const gb = await viem.deployContract("Guestbook");
    await gb.write.sign(["x".repeat(280)]);
    assert.equal(await gb.read.total(), 1n);
  });

  it("NewEntry 이벤트 발생", async () => {
    const gb = await viem.deployContract("Guestbook");
    await gb.write.sign(["이벤트 확인"]);
    const logs = await gb.getEvents.NewEntry();
    assert.equal(logs.length, 1);
    assert.equal(logs[0].args.message, "이벤트 확인");
  });
});