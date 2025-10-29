define(['knockout', 'ojs/ojknockout', 'ojs/ojinputtext', '../jet-composites/resume-application/loader'],
    function (ko, ojInputText, resumeApplicationLoader) {
        function CustomerInformationViewModel() {
            var self = this;

            self.cnicValue = ko.observable('');
            self.nameValue = ko.observable('');
            self.emailValue = ko.observable('');

            // Observable to control the slide-up panel visibility
            self.showResumePanel = ko.observable(false);

            // Mock data for past applications
            self.pastApplications = ko.observableArray([
                {
                    title: 'Meezan Digital Account',
                    lastUpdated: '09 Jul 2024'
                },
                {
                    title: 'Meezan Digital Account',
                    lastUpdated: '09 Jul 2024'
                }
            ]);

            this.connected = () => {
                document.title = "Customer Information";
                console.log('Customer Information page loaded.');
            };

            self.handleNext = function () {
                const cnic = self.cnicValue();
                const name = self.nameValue();
                const email = self.emailValue();

                console.log('Form Data:', {
                    cnic: cnic,
                    name: name,
                    email: email
                });

                if (!cnic || !name || !email) {
                    alert('Please fill in all fields');
                    return;
                }


            };

            self.handleBack = function () {
                window.history.back();
            };

            // Function to show the resume application panel
            self.showPastApplications = function () {
                self.showResumePanel(true);
            };

            // Function to close the resume application panel
            self.closeResumePanel = function () {
                self.showResumePanel(false);
            };

            // Function to handle resume button click
            self.handleResume = function (application) {
                console.log('Resuming application:', application.title);
                // Add your resume logic here
                alert('Resuming application: ' + application.title);
            };

            // Function to start new application
            self.startNewApplication = function () {
                console.log('Starting new application');
                self.closeResumePanel();
                // Add your new application logic here
            };


        }

        return CustomerInformationViewModel;
    }
);