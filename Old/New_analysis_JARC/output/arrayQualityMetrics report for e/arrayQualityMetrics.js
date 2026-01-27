// (C) Wolfgang Huber 2010-2011

// Script parameters - these are set up by R in the function 'writeReport' when copying the 
//   template for this script from arrayQualityMetrics/inst/scripts into the report.

var highlightInitial = [ false, false, false, false, false, false, false, false, false, false, false, false, false, false, false, false, false, false, false, false, false, false, false, true, false, false, true, false, false, false, false, false, false, false, false, false, false, false, false, false, false, false, false, false, false, false, false, false, false, false, false, false, false, false, false, false, false, false, false, false, false, false, false, false, false, false, false, false, false, false, false, false, false, false, false, false, false, true, false, false, false, false, false, false, false, false, true, false, false, false, false, false, false, false, true, true, false, false, false, false, false, false, false, false, false, false, false, false, false, false, false, false, false, false, false, false, false, false, false, false, false, false, false, false, false, false, false, false, true, false, false, true, false, true, true, false, true, false, false, false, false, false, true, false, false, false, false, false, false, true, false, false, true, false, false, false, false, false, false, false, false, false ];
var arrayMetadata    = [ [ "1", "RNA_109", "C1", "AC032", "Control", "A_B_C1_2" ], [ "2", "RNA_110", "C1", "AC062", "Control", "A_G_C1_2" ], [ "3", "RNA_111", "C1", "AC112", "Control", "A_Y_C1_2" ], [ "4", "RNA_112", "C1", "AC032", "Primed", "T_B_C1_2" ], [ "5", "RNA_113", "C1", "AC062", "Primed", "T_G_C1_2" ], [ "6", "RNA_114", "C1", "AC112", "Primed", "T_Y_C1_2" ], [ "7", "RNA_115", "C1", "AC032", "Naive", "V_B_C1_2" ], [ "8", "RNA_116", "C1", "AC062", "Naive", "V_G_C1_2" ], [ "9", "RNA_117", "C1", "AC112", "Naive", "V_Y_C1_2" ], [ "10", "RNA_118", "C2", "AC032", "Control", "A_B_C2_2" ], [ "11", "RNA_119", "C2", "AC062", "Control", "A_G_C2_2" ], [ "12", "RNA_120", "C2", "AC112", "Control", "A_Y_C2_2" ], [ "13", "RNA_121", "C2", "AC032", "Primed", "T_B_C2_2" ], [ "14", "RNA_122", "C2", "AC062", "Primed", "T_G_C2_2" ], [ "15", "RNA_123", "C2", "AC112", "Primed", "T_Y_C2_2" ], [ "16", "RNA_124", "C2", "AC032", "Naive", "V_B_C2_2" ], [ "17", "RNA_125", "C2", "AC062", "Naive", "V_G_C2_2" ], [ "18", "RNA_126", "C2", "AC112", "Naive", "V_Y_C2_2" ], [ "19", "RNA_127", "C3", "AC032", "Control", "A_B_C3_2" ], [ "20", "RNA_128", "C3", "AC062", "Control", "A_G_C3_2" ], [ "21", "RNA_129", "C3", "AC112", "Control", "A_Y_C3_2" ], [ "22", "RNA_130", "C3", "AC032", "Primed", "T_B_C3_2" ], [ "23", "RNA_131", "C3", "AC062", "Primed", "T_G_C3_2" ], [ "24", "RNA_132", "C3", "AC112", "Primed", "T_Y_C3_2" ], [ "25", "RNA_133", "C3", "AC032", "Naive", "V_B_C3_2" ], [ "26", "RNA_134", "C3", "AC062", "Naive", "V_G_C3_2" ], [ "27", "RNA_135", "C3", "AC112", "Naive", "V_Y_C3_2" ], [ "28", "RNA_136", "C4", "AC032", "Control", "A_B_C4_2" ], [ "29", "RNA_137", "C4", "AC062", "Control", "A_G_C4_2" ], [ "30", "RNA_138", "C4", "AC112", "Control", "A_Y_C4_2" ], [ "31", "RNA_139", "C4", "AC032", "Primed", "T_B_C4_2" ], [ "32", "RNA_140", "C4", "AC062", "Primed", "T_G_C4_2" ], [ "33", "RNA_141", "C4", "AC112", "Primed", "T_Y_C4_2" ], [ "34", "RNA_142", "C4", "AC032", "Naive", "V_B_C4_2" ], [ "35", "RNA_143", "C4", "AC062", "Naive", "V_G_C4_2" ], [ "36", "RNA_144", "C4", "AC112", "Naive", "V_Y_C4_2" ], [ "37", "RNA_145", "C5", "AC032", "Control", "A_B_C5_2" ], [ "38", "RNA_146", "C5", "AC062", "Control", "A_G_C5_2" ], [ "39", "RNA_147", "C5", "AC112", "Control", "A_Y_C5_2" ], [ "40", "RNA_148", "C5", "AC032", "Primed", "T_B_C5_2" ], [ "41", "RNA_149", "C5", "AC062", "Primed", "T_G_C5_2" ], [ "42", "RNA_150", "C5", "AC112", "Primed", "T_Y_C5_2" ], [ "43", "RNA_151", "C5", "AC032", "Naive", "V_B_C5_2" ], [ "44", "RNA_152", "C5", "AC062", "Naive", "V_G_C5_2" ], [ "45", "RNA_153", "C5", "AC112", "Naive", "V_Y_C5_2" ], [ "46", "RNA_154", "C6", "AC032", "Control", "A_B_C6_2" ], [ "47", "RNA_155", "C6", "AC062", "Control", "A_G_C6_2" ], [ "48", "RNA_156", "C6", "AC112", "Control", "A_Y_C6_2" ], [ "49", "RNA_157", "C6", "AC032", "Primed", "T_B_C6_2" ], [ "50", "RNA_158", "C6", "AC062", "Primed", "T_G_C6_2" ], [ "51", "RNA_159", "C6", "AC112", "Primed", "T_Y_C6_2" ], [ "52", "RNA_160", "C6", "AC032", "Naive", "V_B_C6_2" ], [ "53", "RNA_161", "C6", "AC062", "Naive", "V_G_C6_2" ], [ "54", "RNA_162", "C6", "AC112", "Naive", "V_Y_C6_2" ], [ "55", "RNA_193", "C1", "AC032", "Control", "A_B_C1_3" ], [ "56", "RNA_194", "C1", "AC062", "Control", "A_G_C1_3" ], [ "57", "RNA_195", "C1", "AC112", "Control", "A_Y_C1_3" ], [ "58", "RNA_196", "C1", "AC032", "Primed", "T_B_C1_3" ], [ "59", "RNA_197", "C1", "AC062", "Primed", "T_G_C1_3" ], [ "60", "RNA_198", "C1", "AC112", "Primed", "T_Y_C1_3" ], [ "61", "RNA_199", "C1", "AC032", "Naive", "V_B_C1_3" ], [ "62", "RNA_200", "C1", "AC062", "Naive", "V_G_C1_3" ], [ "63", "RNA_201", "C1", "AC112", "Naive", "V_Y_C1_3" ], [ "64", "RNA_202", "C2", "AC032", "Control", "A_B_C2_3" ], [ "65", "RNA_203", "C2", "AC062", "Control", "A_G_C2_3" ], [ "66", "RNA_204", "C2", "AC112", "Control", "A_Y_C2_3" ], [ "67", "RNA_205", "C2", "AC032", "Primed", "T_B_C2_3" ], [ "68", "RNA_206", "C2", "AC062", "Primed", "T_G_C2_3" ], [ "69", "RNA_207", "C2", "AC112", "Primed", "T_Y_C2_3" ], [ "70", "RNA_208", "C2", "AC032", "Naive", "V_B_C2_3" ], [ "71", "RNA_209", "C2", "AC062", "Naive", "V_G_C2_3" ], [ "72", "RNA_210", "C2", "AC112", "Naive", "V_Y_C2_3" ], [ "73", "RNA_211", "C3", "AC032", "Control", "A_B_C3_3" ], [ "74", "RNA_212", "C3", "AC062", "Control", "A_G_C3_3" ], [ "75", "RNA_213", "C3", "AC112", "Control", "A_Y_C3_3" ], [ "76", "RNA_214", "C3", "AC032", "Primed", "T_B_C3_3" ], [ "77", "RNA_215", "C3", "AC062", "Primed", "T_G_C3_3" ], [ "78", "RNA_216", "C3", "AC112", "Primed", "T_Y_C3_3" ], [ "79", "RNA_217", "C3", "AC032", "Naive", "V_B_C3_3" ], [ "80", "RNA_218", "C3", "AC062", "Naive", "V_G_C3_3" ], [ "81", "RNA_219", "C3", "AC112", "Naive", "V_Y_C3_3" ], [ "82", "RNA_220", "C4", "AC032", "Control", "A_B_C4_3" ], [ "83", "RNA_221", "C4", "AC062", "Control", "A_G_C4_3" ], [ "84", "RNA_222", "C4", "AC112", "Control", "A_Y_C4_3" ], [ "85", "RNA_223", "C4", "AC032", "Primed", "T_B_C4_3" ], [ "86", "RNA_224", "C4", "AC062", "Primed", "T_G_C4_3" ], [ "87", "RNA_225", "C4", "AC112", "Primed", "T_Y_C4_3" ], [ "88", "RNA_226", "C4", "AC032", "Naive", "V_B_C4_3" ], [ "89", "RNA_227", "C4", "AC062", "Naive", "V_G_C4_3" ], [ "90", "RNA_228", "C4", "AC112", "Naive", "V_Y_C4_3" ], [ "91", "RNA_229", "C5", "AC032", "Control", "A_B_C5_3" ], [ "92", "RNA_230", "C5", "AC062", "Control", "A_G_C5_3" ], [ "93", "RNA_231", "C5", "AC112", "Control", "A_Y_C5_3" ], [ "94", "RNA_232", "C5", "AC032", "Primed", "T_B_C5_3" ], [ "95", "RNA_233", "C5", "AC062", "Primed", "T_G_C5_3" ], [ "96", "RNA_234", "C5", "AC112", "Primed", "T_Y_C5_3" ], [ "97", "RNA_235", "C5", "AC032", "Naive", "V_B_C5_3" ], [ "98", "RNA_236", "C5", "AC062", "Naive", "V_G_C5_3" ], [ "99", "RNA_237", "C5", "AC112", "Naive", "V_Y_C5_3" ], [ "100", "RNA_238", "C6", "AC032", "Control", "A_B_C6_3" ], [ "101", "RNA_239", "C6", "AC062", "Control", "A_G_C6_3" ], [ "102", "RNA_240", "C6", "AC112", "Control", "A_Y_C6_3" ], [ "103", "RNA_241", "C6", "AC032", "Primed", "T_B_C6_3" ], [ "104", "RNA_242", "C6", "AC062", "Primed", "T_G_C6_3" ], [ "105", "RNA_243", "C6", "AC112", "Primed", "T_Y_C6_3" ], [ "106", "RNA_244", "C6", "AC032", "Naive", "V_B_C6_3" ], [ "107", "RNA_245", "C6", "AC062", "Naive", "V_G_C6_3" ], [ "108", "RNA_246", "C6", "AC112", "Naive", "V_Y_C6_3" ], [ "109", "RNA_25", "C1", "AC032", "Control", "A_B_C1_1" ], [ "110", "RNA_26", "C1", "AC062", "Control", "A_G_C1_1" ], [ "111", "RNA_27", "C1", "AC112", "Control", "A_Y_C1_1" ], [ "112", "RNA_28", "C1", "AC032", "Primed", "T_B_C1_1" ], [ "113", "RNA_29", "C1", "AC062", "Primed", "T_G_C1_1" ], [ "114", "RNA_30", "C1", "AC112", "Primed", "T_Y_C1_1" ], [ "115", "RNA_31", "C1", "AC032", "Naive", "V_B_C1_1" ], [ "116", "RNA_32", "C1", "AC062", "Naive", "V_G_C1_1" ], [ "117", "RNA_33", "C1", "AC112", "Naive", "V_Y_C1_1" ], [ "118", "RNA_34", "C2", "AC032", "Control", "A_B_C2_1" ], [ "119", "RNA_35", "C2", "AC062", "Control", "A_G_C2_1" ], [ "120", "RNA_36", "C2", "AC112", "Control", "A_Y_C2_1" ], [ "121", "RNA_37", "C2", "AC032", "Primed", "T_B_C2_1" ], [ "122", "RNA_38", "C2", "AC062", "Primed", "T_G_C2_1" ], [ "123", "RNA_39", "C2", "AC112", "Primed", "T_Y_C2_1" ], [ "124", "RNA_40", "C2", "AC032", "Naive", "V_B_C2_1" ], [ "125", "RNA_41", "C2", "AC062", "Naive", "V_G_C2_1" ], [ "126", "RNA_42", "C2", "AC112", "Naive", "V_Y_C2_1" ], [ "127", "RNA_43", "C3", "AC032", "Control", "A_B_C3_1" ], [ "128", "RNA_44", "C3", "AC062", "Control", "A_G_C3_1" ], [ "129", "RNA_45", "C3", "AC112", "Control", "A_Y_C3_1" ], [ "130", "RNA_46", "C3", "AC032", "Primed", "T_B_C3_1" ], [ "131", "RNA_47", "C3", "AC062", "Primed", "T_G_C3_1" ], [ "132", "RNA_48", "C3", "AC112", "Primed", "T_Y_C3_1" ], [ "133", "RNA_49", "C3", "AC032", "Naive", "V_B_C3_1" ], [ "134", "RNA_50", "C3", "AC062", "Naive", "V_G_C3_1" ], [ "135", "RNA_51", "C3", "AC112", "Naive", "V_Y_C3_1" ], [ "136", "RNA_52", "C4", "AC032", "Control", "A_B_C4_1" ], [ "137", "RNA_53", "C4", "AC062", "Control", "A_G_C4_1" ], [ "138", "RNA_54", "C4", "AC112", "Control", "A_Y_C4_1" ], [ "139", "RNA_55", "C4", "AC032", "Primed", "T_B_C4_1" ], [ "140", "RNA_56", "C4", "AC062", "Primed", "T_G_C4_1" ], [ "141", "RNA_57", "C4", "AC112", "Primed", "T_Y_C4_1" ], [ "142", "RNA_58", "C4", "AC032", "Naive", "V_B_C4_1" ], [ "143", "RNA_59", "C4", "AC062", "Naive", "V_G_C4_1" ], [ "144", "RNA_60", "C4", "AC112", "Naive", "V_Y_C4_1" ], [ "145", "RNA_61", "C5", "AC032", "Control", "A_B_C5_1" ], [ "146", "RNA_62", "C5", "AC062", "Control", "A_G_C5_1" ], [ "147", "RNA_63", "C5", "AC112", "Control", "A_Y_C5_1" ], [ "148", "RNA_64", "C5", "AC032", "Primed", "T_B_C5_1" ], [ "149", "RNA_65", "C5", "AC062", "Primed", "T_G_C5_1" ], [ "150", "RNA_66", "C5", "AC112", "Primed", "T_Y_C5_1" ], [ "151", "RNA_67", "C5", "AC032", "Naive", "V_B_C5_1" ], [ "152", "RNA_68", "C5", "AC062", "Naive", "V_G_C5_1" ], [ "153", "RNA_69", "C5", "AC112", "Naive", "V_Y_C5_1" ], [ "154", "RNA_70", "C6", "AC032", "Control", "A_B_C6_1" ], [ "155", "RNA_71", "C6", "AC062", "Control", "A_G_C6_1" ], [ "156", "RNA_72", "C6", "AC112", "Control", "A_Y_C6_1" ], [ "157", "RNA_73", "C6", "AC032", "Primed", "T_B_C6_1" ], [ "158", "RNA_74", "C6", "AC062", "Primed", "T_G_C6_1" ], [ "159", "RNA_75", "C6", "AC112", "Primed", "T_Y_C6_1" ], [ "160", "RNA_76", "C6", "AC032", "Naive", "V_B_C6_1" ], [ "161", "RNA_77", "C6", "AC062", "Naive", "V_G_C6_1" ], [ "162", "RNA_78", "C6", "AC112", "Naive", "V_Y_C6_1" ] ];
var svgObjectNames   = [ "pca", "dens" ];

var cssText = ["stroke-width:1; stroke-opacity:0.4",
               "stroke-width:3; stroke-opacity:1" ];

// Global variables - these are set up below by 'reportinit'
var tables;             // array of all the associated ('tooltips') tables on the page
var checkboxes;         // the checkboxes
var ssrules;


function reportinit() 
{
 
    var a, i, status;

    /*--------find checkboxes and set them to start values------*/
    checkboxes = document.getElementsByName("ReportObjectCheckBoxes");
    if(checkboxes.length != highlightInitial.length)
	throw new Error("checkboxes.length=" + checkboxes.length + "  !=  "
                        + " highlightInitial.length="+ highlightInitial.length);
    
    /*--------find associated tables and cache their locations------*/
    tables = new Array(svgObjectNames.length);
    for(i=0; i<tables.length; i++) 
    {
        tables[i] = safeGetElementById("Tab:"+svgObjectNames[i]);
    }

    /*------- style sheet rules ---------*/
    var ss = document.styleSheets[0];
    ssrules = ss.cssRules ? ss.cssRules : ss.rules; 

    /*------- checkboxes[a] is (expected to be) of class HTMLInputElement ---*/
    for(a=0; a<checkboxes.length; a++)
    {
	checkboxes[a].checked = highlightInitial[a];
        status = checkboxes[a].checked; 
        setReportObj(a+1, status, false);
    }

}


function safeGetElementById(id)
{
    res = document.getElementById(id);
    if(res == null)
        throw new Error("Id '"+ id + "' not found.");
    return(res)
}

/*------------------------------------------------------------
   Highlighting of Report Objects 
 ---------------------------------------------------------------*/
function setReportObj(reportObjId, status, doTable)
{
    var i, j, plotObjIds, selector;

    if(doTable) {
	for(i=0; i<svgObjectNames.length; i++) {
	    showTipTable(i, reportObjId);
	} 
    }

    /* This works in Chrome 10, ssrules will be null; we use getElementsByClassName and loop over them */
    if(ssrules == null) {
	elements = document.getElementsByClassName("aqm" + reportObjId); 
	for(i=0; i<elements.length; i++) {
	    elements[i].style.cssText = cssText[0+status];
	}
    } else {
    /* This works in Firefox 4 */
    for(i=0; i<ssrules.length; i++) {
        if (ssrules[i].selectorText == (".aqm" + reportObjId)) {
		ssrules[i].style.cssText = cssText[0+status];
		break;
	    }
	}
    }

}

/*------------------------------------------------------------
   Display of the Metadata Table
  ------------------------------------------------------------*/
function showTipTable(tableIndex, reportObjId)
{
    var rows = tables[tableIndex].rows;
    var a = reportObjId - 1;

    if(rows.length != arrayMetadata[a].length)
	throw new Error("rows.length=" + rows.length+"  !=  arrayMetadata[array].length=" + arrayMetadata[a].length);

    for(i=0; i<rows.length; i++) 
 	rows[i].cells[1].innerHTML = arrayMetadata[a][i];
}

function hideTipTable(tableIndex)
{
    var rows = tables[tableIndex].rows;

    for(i=0; i<rows.length; i++) 
 	rows[i].cells[1].innerHTML = "";
}


/*------------------------------------------------------------
  From module 'name' (e.g. 'density'), find numeric index in the 
  'svgObjectNames' array.
  ------------------------------------------------------------*/
function getIndexFromName(name) 
{
    var i;
    for(i=0; i<svgObjectNames.length; i++)
        if(svgObjectNames[i] == name)
	    return i;

    throw new Error("Did not find '" + name + "'.");
}


/*------------------------------------------------------------
  SVG plot object callbacks
  ------------------------------------------------------------*/
function plotObjRespond(what, reportObjId, name)
{

    var a, i, status;

    switch(what) {
    case "show":
	i = getIndexFromName(name);
	showTipTable(i, reportObjId);
	break;
    case "hide":
	i = getIndexFromName(name);
	hideTipTable(i);
	break;
    case "click":
        a = reportObjId - 1;
	status = !checkboxes[a].checked;
	checkboxes[a].checked = status;
	setReportObj(reportObjId, status, true);
	break;
    default:
	throw new Error("Invalid 'what': "+what)
    }
}

/*------------------------------------------------------------
  checkboxes 'onchange' event
------------------------------------------------------------*/
function checkboxEvent(reportObjId)
{
    var a = reportObjId - 1;
    var status = checkboxes[a].checked;
    setReportObj(reportObjId, status, true);
}


/*------------------------------------------------------------
  toggle visibility
------------------------------------------------------------*/
function toggle(id){
  var head = safeGetElementById(id + "-h");
  var body = safeGetElementById(id + "-b");
  var hdtxt = head.innerHTML;
  var dsp;
  switch(body.style.display){
    case 'none':
      dsp = 'block';
      hdtxt = '-' + hdtxt.substr(1);
      break;
    case 'block':
      dsp = 'none';
      hdtxt = '+' + hdtxt.substr(1);
      break;
  }  
  body.style.display = dsp;
  head.innerHTML = hdtxt;
}
