(function () {
    'use strict';

    angular.module('resumeApp', [])
        .controller('ResumeController', function ($window) {
            var page = this;

            page.activeSection = 'overview';
            page.projects = [
                {
                    title: 'Website Development',
                    description: 'Created web experiences using HTML, CSS, and JavaScript.',
                    focus: 'Frontend development'
                },
                {
                    title: 'Database Work',
                    description: 'Worked with databases to organize and manage information.',
                    focus: 'Data and database systems'
                },
                {
                    title: 'Software Projects',
                    description: 'Built software solutions while applying programming fundamentals.',
                    focus: 'Software engineering'
                }
            ];
            page.contact = {};

            page.showSection = function (section) {
                page.activeSection = section;
            };

            page.exportToPdf = function () {
                $window.print();
            };

            page.noteFormDemo = function () {
                page.formNotice = 'This demo form is not connected to a mail service, so your message was not sent.';
            };
        });
}());
