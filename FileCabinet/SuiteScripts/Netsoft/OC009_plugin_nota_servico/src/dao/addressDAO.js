/**
 * @copyright © 2021, Oracle and/or its affiliates. All rights reserved.
 *
 * @NApiVersion 2.1
 * @NModuleScope Public
 */
define(["require", "exports", "../types/address", "../types/city", "../types/employee", "../types/subsidiary", "../types/vendor", "./dao"], function (require, exports, address_1, city_1, employee_1, subsidiary_1, vendor_1, dao_1) {
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.queryEmployeeAddressMapByEmployeeIds = exports.querySubsidiaryAddressBySubsidiaryId = exports.queryVendorAddressMapByVendorIds = exports.queryEntityAddressById = void 0;
    var queryEntityAddressById = function (addressId) {
        if (!addressId)
            return null;
        var sql = "SELECT ".concat(address_1.AddressFields.Id, ", \n        ").concat(address_1.AddressFields.City, ",\n        ").concat(address_1.AddressFields.Street, ",\n        ").concat(address_1.AddressFields.District, ",\n        ").concat(address_1.AddressFields.Number, ",\n        ").concat(address_1.AddressFields.State, ",\n        ").concat(address_1.AddressFields.Zip, ",\n        ").concat(address_1.AddressFields.Country, ",\n        ").concat(address_1.AddressFields.CityBRL, ",\n        ").concat(address_1.AddressFields.Complement, "\n    FROM   ").concat(address_1.EntityAddressTable, " (NOLOCK) \n    WHERE  ").concat(address_1.AddressFields.Id, " = ").concat(addressId);
        var addresses = new dao_1.QueryWrapper().runSuiteQL(sql);
        if (addresses && addresses.length > 0) {
            return {
                id: addresses[0][address_1.AddressFields.Id],
                city: addresses[0][address_1.AddressFields.City],
                street: addresses[0][address_1.AddressFields.Street],
                district: addresses[0][address_1.AddressFields.District],
                number: addresses[0][address_1.AddressFields.Number],
                state: addresses[0][address_1.AddressFields.State],
                zip: addresses[0][address_1.AddressFields.Zip],
                country: addresses[0][address_1.AddressFields.Country],
                cityBRL: addresses[0][address_1.AddressFields.CityBRL],
                complement: addresses[0][address_1.AddressFields.Complement]
            };
        }
        return null;
    };
    exports.queryEntityAddressById = queryEntityAddressById;
    var queryVendorAddressMapByVendorIds = function (vendorIds) {
        if (vendorIds == null || vendorIds.length === 0)
            return null;
        var sql = "SELECT \n        ".concat(vendor_1.VendorTable, ".").concat(vendor_1.VendorFields.Id, " as vendorid,\n        vendorAddress.").concat(address_1.AddressFields.Id, ", \n        vendorAddressCity.").concat(city_1.CityFields.Name, " as city,\n        vendorAddress.").concat(address_1.AddressFields.Street, ",\n        vendorAddress.").concat(address_1.AddressFields.District, ",\n        vendorAddress.").concat(address_1.AddressFields.Number, ",\n        vendorAddress.").concat(address_1.AddressFields.State, ",\n        vendorAddress.").concat(address_1.AddressFields.Zip, ",\n        vendorAddress.").concat(address_1.AddressFields.Country, ",\n        vendorAddress.").concat(address_1.AddressFields.CityBRL, ",\n        vendorAddress.").concat(address_1.AddressFields.Complement, "\n    FROM ").concat(vendor_1.VendorTable, " (NOLOCK) \n    INNER JOIN ").concat(address_1.EntityAddressTable, " vendorAddress (NOLOCK) ON (\n        ").concat(vendor_1.VendorTable, ".").concat(vendor_1.VendorFields.DefaultBillingAddress, " = vendorAddress.").concat(address_1.AddressFields.Id, " )\n    LEFT JOIN ").concat(city_1.CityTable, " AS vendorAddressCity (NOLOCK) ON (\n        vendorAddressCity.").concat(city_1.CityFields.Id, " = vendorAddress.").concat(address_1.AddressFields.CityBRL, " )\n    WHERE  ").concat(vendor_1.VendorTable, ".").concat(vendor_1.VendorFields.Id, " IN ('").concat(vendorIds.join("','"), "')");
        var addresses = new dao_1.QueryWrapper().runSuiteQL(sql);
        var result = {};
        if (addresses) {
            addresses.forEach(function (row) {
                result[row["vendorid"]] = {
                    id: row[address_1.AddressFields.Id],
                    city: row["city"],
                    street: row[address_1.AddressFields.Street],
                    district: row[address_1.AddressFields.District],
                    number: row[address_1.AddressFields.Number],
                    state: row[address_1.AddressFields.State],
                    zip: row[address_1.AddressFields.Zip],
                    country: row[address_1.AddressFields.Country],
                    cityBRL: row[address_1.AddressFields.CityBRL],
                    complement: row[address_1.AddressFields.Complement]
                };
            });
        }
        return result;
    };
    exports.queryVendorAddressMapByVendorIds = queryVendorAddressMapByVendorIds;
    var querySubsidiaryAddressBySubsidiaryId = function (subsidiaryId) {
        if (!subsidiaryId)
            return null;
        var sql = "SELECT subsidiaryAddress.".concat(address_1.AddressFields.Id, ", \n            subsidiaryAddressCity.").concat(city_1.CityFields.Name, " as city,\n            subsidiaryAddress.").concat(address_1.AddressFields.Street, ",\n            subsidiaryAddress.").concat(address_1.AddressFields.District, ",\n            subsidiaryAddress.").concat(address_1.AddressFields.Number, ",\n            subsidiaryAddress.").concat(address_1.AddressFields.State, ",\n            subsidiaryAddress.").concat(address_1.AddressFields.Zip, ",\n            subsidiaryAddress.").concat(address_1.AddressFields.Country, ",\n            subsidiaryAddress.").concat(address_1.AddressFields.CityBRL, ",\n            subsidiaryAddress.").concat(address_1.AddressFields.Complement, "\n        FROM ").concat(subsidiary_1.SubsidiaryTable, " (NOLOCK) \n        INNER JOIN ").concat(address_1.SubsidiaryMainAddressTable, " as subsidiaryAddress (NOLOCK) ON (\n            ").concat(subsidiary_1.SubsidiaryTable, ".").concat(subsidiary_1.SubsidiaryFields.MainAddress, " = subsidiaryAddress.").concat(address_1.AddressFields.Id, " )\n        LEFT JOIN ").concat(city_1.CityTable, " AS subsidiaryAddressCity (NOLOCK) ON (\n            subsidiaryAddressCity.").concat(city_1.CityFields.Id, " = subsidiaryAddress.").concat(address_1.AddressFields.CityBRL, " )\n        WHERE ").concat(subsidiary_1.SubsidiaryTable, ".").concat(subsidiary_1.SubsidiaryFields.Id, " = ").concat(subsidiaryId);
        var addresses = new dao_1.QueryWrapper().runSuiteQL(sql);
        if (addresses && addresses.length > 0) {
            return {
                id: addresses[0][address_1.AddressFields.Id],
                city: addresses[0]["city"],
                street: addresses[0][address_1.AddressFields.Street],
                district: addresses[0][address_1.AddressFields.District],
                number: addresses[0][address_1.AddressFields.Number],
                state: addresses[0][address_1.AddressFields.State],
                zip: addresses[0][address_1.AddressFields.Zip],
                country: addresses[0][address_1.AddressFields.Country],
                cityBRL: addresses[0][address_1.AddressFields.CityBRL],
                complement: addresses[0][address_1.AddressFields.Complement]
            };
        }
        return null;
    };
    exports.querySubsidiaryAddressBySubsidiaryId = querySubsidiaryAddressBySubsidiaryId;
    var queryEmployeeAddressMapByEmployeeIds = function (employeeIds) {
        if (employeeIds == null || employeeIds.length === 0)
            return null;
        // prettier-ignore
        var sql = "\n        SELECT\n            ".concat(employee_1.EmployeeTable, ".").concat(employee_1.EmployeeFields.Id, " AS employeeid,\n            ").concat(employee_1.EmployeeEntityAddressTable, ".").concat(employee_1.EmployeeEntityAddressFields.Id, ",\n            ").concat(employee_1.EmployeeEntityAddressTable, ".").concat(employee_1.EmployeeEntityAddressFields.City, ",\n            ").concat(employee_1.EmployeeEntityAddressTable, ".").concat(employee_1.EmployeeEntityAddressFields.Street, ",\n            ").concat(employee_1.EmployeeEntityAddressTable, ".").concat(employee_1.EmployeeEntityAddressFields.District, ",\n            ").concat(employee_1.EmployeeEntityAddressTable, ".").concat(employee_1.EmployeeEntityAddressFields.Number, ",\n            ").concat(employee_1.EmployeeEntityAddressTable, ".").concat(employee_1.EmployeeEntityAddressFields.State, ",\n            ").concat(employee_1.EmployeeEntityAddressTable, ".").concat(employee_1.EmployeeEntityAddressFields.Zip, ",\n            ").concat(employee_1.EmployeeEntityAddressTable, ".").concat(employee_1.EmployeeEntityAddressFields.Country, ",\n            ").concat(employee_1.EmployeeEntityAddressTable, ".").concat(employee_1.EmployeeEntityAddressFields.CityBrl, ",\n            ").concat(employee_1.EmployeeEntityAddressTable, ".").concat(employee_1.EmployeeEntityAddressFields.Complement, "\n        FROM\n            ").concat(employee_1.EmployeeTable, " (NOLOCK)\n            INNER JOIN ").concat(employee_1.EmployeeAddressBookTable, " (NOLOCK) ON ").concat(employee_1.EmployeeAddressBookTable, ".").concat(employee_1.EmployeeAddressBookFields.Entity, " = ").concat(employee_1.EmployeeTable, ".").concat(employee_1.EmployeeFields.Id, " AND \n                                                               ").concat(employee_1.EmployeeAddressBookTable, ".").concat(employee_1.EmployeeAddressBookFields.DefaultBilling, " = 'T'\n            INNER JOIN ").concat(employee_1.EmployeeEntityAddressTable, " (NOLOCK) ON ").concat(employee_1.EmployeeEntityAddressTable, ".").concat(employee_1.EmployeeEntityAddressFields.Id, " = ").concat(employee_1.EmployeeAddressBookTable, ".").concat(employee_1.EmployeeAddressBookFields.Address, "\n        WHERE\n            ").concat(employee_1.EmployeeTable, ".").concat(employee_1.EmployeeFields.Id, " IN (").concat(employeeIds.join(","), ")\n    ");
        var addresses = new dao_1.QueryWrapper().runSuiteQL(sql);
        var result = {};
        if (addresses) {
            addresses.forEach(function (row) {
                result[row["employeeid"]] = {
                    id: row[employee_1.EmployeeEntityAddressFields.Id],
                    city: row[employee_1.EmployeeEntityAddressFields.City],
                    street: row[employee_1.EmployeeEntityAddressFields.Street],
                    district: row[employee_1.EmployeeEntityAddressFields.District],
                    number: row[employee_1.EmployeeEntityAddressFields.Number],
                    state: row[employee_1.EmployeeEntityAddressFields.State],
                    zip: row[employee_1.EmployeeEntityAddressFields.Zip],
                    country: row[employee_1.EmployeeEntityAddressFields.Country],
                    cityBRL: row[employee_1.EmployeeEntityAddressFields.CityBrl],
                    complement: row[employee_1.EmployeeEntityAddressFields.Complement]
                };
            });
        }
        return result;
    };
    exports.queryEmployeeAddressMapByEmployeeIds = queryEmployeeAddressMapByEmployeeIds;
});
