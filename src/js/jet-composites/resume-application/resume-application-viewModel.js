/**
  Copyright (c) 2015, 2025, Oracle and/or its affiliates.
  Licensed under The Universal Permissive License (UPL), Version 1.0
  as shown at https://oss.oracle.com/licenses/upl/
*/
'use strict';
define(
  ['knockout', 'ojs/ojknockout', 'ojs/ojcontext'], function (ko, Context) {

    function ResumeApplicationViewModel(context) {
      var self = this;
      var busyContext = Context.getContext(context.element).getBusyContext();
      var options = { "description": "Web Component Startup - Waiting for data" };
      self.busyResolve = busyContext.addBusyState(options);

      self.composite = context.element;

      // --- Component Data ---
      // Mock data for the two previously saved applications
      self.applications = ko.observableArray([
        { id: 1, name: 'Meezan Digital Account', lastUpdated: '09 Jul 2024' },
        { id: 2, name: 'Meezan Digital Account', lastUpdated: '09 Jul 2024' }
      ]);

      // Handlers
      self.resumeApplication = function (data) {
        console.log('Resuming application:', data.id);
        // Add navigation or logic to load the selected application
      };

      self.startNewApplication = function () {
        console.log('Starting new application...');
        // Add navigation or logic to start fresh
      };
      // --- End Component Data ---


      self.busyResolve();
    };


    return ResumeApplicationViewModel;
  });