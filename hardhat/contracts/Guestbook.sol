// SPDX-License-Identifier: MIT
pragma solidity ^0.8.20;

contract Guestbook {
    struct Entry { address author; string message; uint256 timestamp; }
    Entry[] private entries;
    event NewEntry(address indexed author, string message, uint256 timestamp);

    function sign(string calldata message) external {
        require(bytes(message).length > 0 && bytes(message).length <= 280, "1-280 chars");
        entries.push(Entry(msg.sender, message, block.timestamp));
        emit NewEntry(msg.sender, message, block.timestamp);
    }
    function getEntries() external view returns (Entry[] memory) { return entries; }
    function total() external view returns (uint256) { return entries.length; }
}