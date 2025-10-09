/*
Copyright 2008-2009 University of Cambridge
Copyright 2008-2009 University of Toronto

Licensed under the Educational Community License (ECL), Version 2.0 or the New
BSD license. You may not use this file except in compliance with one of these
Licenses.

You may obtain a copy of the ECL 2.0 License and BSD License at
https://source.fluidproject.org/svn/LICENSE.txt
*/

/*global jQuery*/
/*global fluid_1_2*/

fluid_1_2 = fluid_1_2 || {};

(function($, fluid) {
    
    /**
     * A View representing the Decapod Capture screen.
     * Contains a thumbnail browser component.
     * Responsible for actions such as taking picture, fixing images,
     * and comparing before/after versions.
     *
     * @param {Object} container
     * @param {Object} options
     */
    fluid.decapod.capture = function(container, options) {
		
		/**
		 * Changes the image displayed in the preview area to be the current one.
		 */
		var refreshPreview = function() {
			// TODO Implement the refreshPreview functionality.
		}
		
		// --Start of the creator function.
        var that = fluid.initView("fluid.capture", container, options);
        
		// TODO Add a model to the creator function (a list of images).
		// It should be shared with the ThumbBrowser subcomponent.
		
        /**
         * Takes a picture, using the server-side API. Adds the newly taken
         * picture to the list of images and makes it current (that is, selects
         * it in the thumbnail browser and shows in in the Preview area).
         */
		that.takePicture = function() {			
            // TODO Implement the takePicture functionality.
        };
		
		/**
		 * Dewarps the current image, using the server-side API. Should not
		 * replace the original image file with the new one, since comparison
		 * might be requested at a later stage.
		 */
		that.fixImage = function() {
            // TODO Implement the fixImage functionality.
        };
		
		/**
		 * Opens a compare screen where the original and dewarped version of the
		 * image can be reviewed.
		 */
		that.compare = function() {
            // TODO Implement the compare functionality.
        };
		
		that.thumbBrowser = fluid.initSubComponent(that, "thumbBrowser",
    		[that.locate("thumbBrowser"), fluid.COMPONENT_OPTIONS]);
        
        return that;
    };

	// --Start of fluid.defaults.
    fluid.defaults("fluid.capture", {

        selectors: {
            thumbsView: ".fl-col-thumbs",
			preview: ".fl-col-preview",
			captureButton: ".fl-btn-capture",
			fixButton: ".fl-btn-preview",
			compareButton: ".fl-btn-compare",
			cameraZoom: ".fl-combo-zoom"
        },
		
        events: {
            modelChanged: null, // when a picture from the list has been added/removed
            onThumbSelect: null,
            onThumbDelete: null,
			onTakePicture: null,
			onFixImage: null,
			onCompare: null
        },
		
		listeners: {
			onThumbSelect: refreshPreview
		},
		
		thumbBrowser: {
        	type: "fluid.thumbBrowser"
   		}
    
    });

})(jQuery, fluid_1_2);
