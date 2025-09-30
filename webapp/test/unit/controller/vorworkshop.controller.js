/*global QUnit*/

sap.ui.define([
	"vor/zvor_workshop/controller/vorworkshop.controller"
], function (Controller) {
	"use strict";

	QUnit.module("vorworkshop Controller");

	QUnit.test("I should test the vorworkshop controller", function (assert) {
		var oAppController = new Controller();
		oAppController.onInit();
		assert.ok(oAppController);
	});

});