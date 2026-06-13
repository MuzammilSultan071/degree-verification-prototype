// SPDX-License-Identifier: MIT
pragma solidity ^0.8.20;

contract CertificateVerification {
    struct Certificate {
        string certificateId;
        string owner;
        bytes32 hashValue;
        bool isVerified;
        uint256 timestamp;
    }

    address public admin;
    mapping(string => Certificate) private certificates;

    event CertificateRegistered(string certificateId, string owner, bytes32 hashValue, uint256 timestamp);
    event CertificateVerified(string certificateId, bool isVerified);

    modifier onlyAdmin() {
        require(msg.sender == admin, "Only admin can call this function");
        _;
    }

    constructor() {
        admin = msg.sender;
    }

    function registerCertificate(
        string memory _certificateId,
        string memory _owner,
        bytes32 _hashValue
    ) public onlyAdmin {
        require(bytes(_certificateId).length > 0, "Certificate ID required");
        require(certificates[_certificateId].timestamp == 0, "Certificate already exists");

        certificates[_certificateId] = Certificate({
            certificateId: _certificateId,
            owner: _owner,
            hashValue: _hashValue,
            isVerified: true,
            timestamp: block.timestamp
        });

        emit CertificateRegistered(_certificateId, _owner, _hashValue, block.timestamp);
    }

    function verifyCertificate(
        string memory _certificateId,
        bytes32 _hashValue
    ) public view returns (bool) {
        Certificate memory cert = certificates[_certificateId];
        if (cert.timestamp == 0) {
            return false;
        }
        return cert.hashValue == _hashValue && cert.isVerified;
    }

    function getCertificate(
        string memory _certificateId
    ) public view returns (
        string memory certificateId,
        string memory owner,
        bytes32 hashValue,
        bool isVerified,
        uint256 timestamp
    ) {
        Certificate memory cert = certificates[_certificateId];
        require(cert.timestamp != 0, "Certificate not found");

        return (
            cert.certificateId,
            cert.owner,
            cert.hashValue,
            cert.isVerified,
            cert.timestamp
        );
    }
} 
