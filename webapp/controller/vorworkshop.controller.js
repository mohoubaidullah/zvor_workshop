var string = "";
sap.ui.define([
	"sap/ui/core/mvc/Controller"
], function (Controller) {
	"use strict";

	return Controller.extend("vor.zvor_workshop.controller.vorworkshop", {
		onInit: function () {
		var complete_url = window.location.href;
			var pieces = complete_url.split("ccc");
			if (pieces.length === 2) {
				string = pieces[1];
				this.zrecord = string.substr(1, 10);
			}

			var that = this;
			var oModel = that.getOwnerComponent().getModel();
			var sPath = "/notificationSubmitSet('" + this.zrecord + "')";
			
			oModel.read(sPath, {
				success: function (oData, response) {
						var oModel3 = new sap.ui.model.json.JSONModel(oData);
						var osf = that.getView().byId("mainForm1");
						osf.setModel(oModel3);
				},
				error : function (oData, response) {
					
				}
			});
		}
	});
});