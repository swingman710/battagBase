export type CheckItem={id:string;title:string;criteria:string;refs:string[];phase:string;evidenceRequired:boolean};
export const templateVersion="BEI-QC Rev 1.0 / 2026-10-28";
export const researchDate="October 28, 2026";
export const sourceCatalog:Record<string,{title:string;url:string;review:string}>={
  "OSHA403": {
    "title": "OSHA 29 CFR 1926.403 \u2014 Electrical installation requirements",
    "url": "https://www.osha.gov/laws-regs/regulations/standardnumber/1926/1926.403",
    "review": "Public regulation reviewed; applicable construction requirements."
  },
  "OSHA417": {
    "title": "OSHA 29 CFR 1926.417 \u2014 Lockout and tagging",
    "url": "https://www.osha.gov/laws-regs/regulations/standardnumber/1926/1926.417",
    "review": "Public regulation reviewed; apply the employer\u2019s electrical safety program."
  },
  "SAFETY": {
    "title": "NFPA 70E \u2014 Electrical Safety in the Workplace",
    "url": "https://www.nfpa.org/education-and-research/electrical/learn-more-about-nfpa-70e",
    "review": "Public scope reviewed only. Full standard and applicable edition must be checked by project reviewer."
  },
  "ATS": {
    "title": "ANSI/NETA ATS-2025 \u2014 Acceptance Testing Specifications",
    "url": "https://www.netaworld.org/standards",
    "review": "Public scope reviewed only; licensed full text was not available. No assertion of full ATS compliance."
  },
  "UFGS08": {
    "title": "UFGS 26 08 00 \u2014 Apparatus Inspection and Testing",
    "url": "https://www.wbdg.org/FFC/DOD/UFGS/UFGS%2026%2008%2000.pdf",
    "review": "Public specification reviewed, Part 3. Guide specification; requirements apply only when incorporated into the project."
  },
  "UFGS20": {
    "title": "UFGS 26 20 00 \u2014 Interior Distribution System (May 2025, Change 2 February 2026)",
    "url": "https://www.wbdg.org/FFC/DOD/UFGS/UFGS%2026%2020%2000.pdf",
    "review": "Public specification reviewed, Part 3. Tailor to adopted code and contract."
  },
  "UFGS28": {
    "title": "UFGS 26 28 00.00 10 \u2014 Motor Control Centers, Switchboards and Panelboards (February 2026)",
    "url": "https://www.wbdg.org/FFC/DOD/UFGS/UFGS%2026%2028%2000.00%2010.pdf",
    "review": "Public specification reviewed, 3.5.1 including equipment-specific acceptance checks. Not a universal contract requirement."
  },
  "UFGSGEN": {
    "title": "UFGS 26 32 15 \u2014 Stationary Engine-Generator Sets (February 2026)",
    "url": "https://www.wbdg.org/FFC/DOD/UFGS/UFGS%2026%2032%2015.pdf",
    "review": "Public specification reviewed, 3.6. Project determines load, duration, acceptance limits and witnesses."
  },
  "UFGSATS": {
    "title": "UFGS 26 36 23 \u2014 Automatic Transfer Switches (February 2026)",
    "url": "https://www.wbdg.org/FFC/DOD/UFGS/UFGS%2026%2036%2023.pdf",
    "review": "Public specification reviewed, 3.2\u20133.3. Testing and operating sequence must be approved for the actual installation."
  },
  "PANEL": {
    "title": "Schneider Electric NQ/NQM \u2014 Installation, 80043-712-06",
    "url": "https://productinfo.se.com/80043-712-06_nq_nqm_panelboards_ib/viewer?docidentity=Installation-E8AEEC88&extension=xml&lang=en&manualidentity=DocumentTypeProductCategoryRangeNam-E8AA3EB4",
    "review": "OEM instructions reviewed. Example equipment only; replace with exact installed panel manual and label."
  },
  "TX": {
    "title": "Eaton low-voltage dry-type transformer IOM, IL PG24836G-591H Rev. 7 (February 2024)",
    "url": "https://www.eaton.com/content/dam/eaton/products/low-voltage-power-distribution-controls-systems/transformer/files/installation-operation-and-maintenance-manual-ilpg24836g591h.pdf",
    "review": "OEM manual reviewed, sections 5\u20138. Applies to listed Eaton dry-type family, not liquid-filled/MV transformers."
  },
  "UPS": {
    "title": "Eaton 93PM UPS IOM, 164000388 Rev. 13 \u2014 \u00a7\u00a74.12\u20134.14",
    "url": "https://www.eaton.com/content/dam/eaton/products/backup-power-ups-surge-it-power-distribution/backup-power-ups/eaton-93pm-ups/manuals/eaton-93pm-150-cap-ups-P-164000388.pdf",
    "review": "OEM installation checklist and startup provisions reviewed. Exact model\u2019s OEM checklist remains required."
  },
  "DOCK": {
    "title": "ASCO Series 300 Quick Connect with Breaker \u2014 Manual 381333-504",
    "url": "https://www.se.com/us/en/download/document/ASC-TS-UM-3QC/",
    "review": "Official manual catalog verified; catalog summary only, full manual not retrieved. Exact model\u2019s instructions and approved connection procedure required."
  },
  "IP": {
    "title": "Bender Isolated Power Panels for Healthcare \u2014 NAE209501-2",
    "url": "https://www.bender.de/fileadmin/content/Products/m/binc/Panels-med_manual_NAE209501-2_web.pdf",
    "review": "OEM installation manual reviewed. Healthcare isolated-power scope only."
  },
  "LIM": {
    "title": "Bender LIM2010 User Manual \u2014 NAE2025011 (February 2013)",
    "url": "https://www.benderinc.com/fileadmin/content/Products/m/e/LIM2010_manual_NAE2025011.pdf",
    "review": "OEM wiring, alarms and settings sections reviewed. Verify current revision for installed device."
  },
  "NFPA99": {
    "title": "NFPA 99 \u2014 Health Care Facilities Code",
    "url": "https://www.nfpa.org/product/nfpa-99-standard-development/p0099code",
    "review": "Public scope reviewed only. Project-adopted edition and applicable isolated-power acceptance requirements require full-text verification."
  },
  "NFPA110": {
    "title": "NFPA 110 \u2014 Emergency and Standby Power Systems",
    "url": "https://www.nfpa.org/product/nfpa-110-standard-for-emergency-and-standby-power-systems/p0110code",
    "review": "Public scope reviewed only. Full text, project applicability and adopted edition require technical review."
  }
};
export const checklistDefinitions:Record<string,CheckItem[]>={
  "Normal": [
    {
      "id": "G01",
      "title": "Approved basis and equipment identity",
      "criteria": "Match asset, location and ratings to the approved submittal and one-line. Record drawing revision.",
      "refs": [
        "OSHA403",
        "UFGS08"
      ],
      "phase": "Documentation",
      "evidenceRequired": true
    },
    {
      "id": "G02",
      "title": "Safe access and work controls",
      "criteria": "Verify the task\u2019s isolation, tagging and hazard-control record under BEI procedures before internal inspection.",
      "refs": [
        "OSHA417",
        "SAFETY"
      ],
      "phase": "Safety hold",
      "evidenceRequired": true
    },
    {
      "id": "G03",
      "title": "Equipment condition",
      "criteria": "No unresolved shipping damage, contamination, moisture or damaged insulation. Document any discrepancy.",
      "refs": [
        "OSHA403"
      ],
      "phase": "Installation",
      "evidenceRequired": false
    },
    {
      "id": "G04",
      "title": "Mounting and environment",
      "criteria": "Verify support, anchorage, enclosure suitability and unobstructed ventilation against approved details and OEM instructions.",
      "refs": [
        "OSHA403"
      ],
      "phase": "Installation",
      "evidenceRequired": false
    },
    {
      "id": "G05",
      "title": "Access and working space",
      "criteria": "Confirm required access, working space and guarding against the applicable project code and layout.",
      "refs": [
        "OSHA403"
      ],
      "phase": "Installation",
      "evidenceRequired": false
    },
    {
      "id": "G06",
      "title": "Wiring entries and identification",
      "criteria": "Inspect conductor identification, entry protection and specified penetration seals against approved installation details.",
      "refs": [
        "UFGS20"
      ],
      "phase": "Installation",
      "evidenceRequired": false
    },
    {
      "id": "G07",
      "title": "Grounding and bonding",
      "criteria": "Verify the installed grounding/bonding arrangement matches the approved design; do not assume a neutral bond is required.",
      "refs": [
        "UFGS20",
        "OSHA403"
      ],
      "phase": "Installation",
      "evidenceRequired": false
    },
    {
      "id": "G08",
      "title": "Connection quality and torque record",
      "criteria": "Record exact OEM torque reference, tool/calibration ID and completed termination-log reference. Do not apply generic torque values.",
      "refs": [
        "OSHA403"
      ],
      "phase": "Installation",
      "evidenceRequired": true
    },
    {
      "id": "G09",
      "title": "Equipment and circuit labels",
      "criteria": "Verify durable equipment, source and disconnect identification and project-required warning labels.",
      "refs": [
        "OSHA403"
      ],
      "phase": "Installation",
      "evidenceRequired": false
    },
    {
      "id": "G10",
      "title": "Covers and final condition",
      "criteria": "Inspect cleanliness, required barriers, filler plates and secured covers after work is complete.",
      "refs": [
        "OSHA403"
      ],
      "phase": "Installation",
      "evidenceRequired": false
    },
    {
      "id": "G11",
      "title": "Project acceptance evidence",
      "criteria": "Identify required test reports and reviewer disposition. Unperformed or failed required tests remain open; missing work is not N/A.",
      "refs": [
        "UFGS08"
      ],
      "phase": "Test report hold",
      "evidenceRequired": true
    },
    {
      "id": "P01",
      "title": "Panel configuration",
      "criteria": "Verify bus, main, branch devices and enclosure against the approved schedule.",
      "refs": [
        "PANEL"
      ],
      "phase": "Installation",
      "evidenceRequired": false
    },
    {
      "id": "P02",
      "title": "Circuit schedule",
      "criteria": "Confirm directory accuracy, circuit numbers, spare ways and permanent labeling.",
      "refs": [
        "UFGS20"
      ],
      "phase": "Installation",
      "evidenceRequired": false
    },
    {
      "id": "P03",
      "title": "Neutral arrangement",
      "criteria": "Confirm service/subpanel use and the resulting neutral isolation or bonding per design and OEM.",
      "refs": [
        "PANEL"
      ],
      "phase": "Installation",
      "evidenceRequired": false
    },
    {
      "id": "P04",
      "title": "Protective devices",
      "criteria": "Verify approved breaker compatibility, ratings and specified settings; document study reference.",
      "refs": [
        "UFGS28"
      ],
      "phase": "Installation",
      "evidenceRequired": false
    },
    {
      "id": "P05",
      "title": "Panel test record",
      "criteria": "Record specified insulation, continuity and protective-function report references and acceptance disposition.",
      "refs": [
        "UFGS08"
      ],
      "phase": "Test report hold",
      "evidenceRequired": true
    },
    {
      "id": "C01",
      "title": "Deficiencies and turnover disposition",
      "criteria": "Record open items, retest references and authorized project-review disposition. Checklist completion is not an energization release.",
      "refs": [
        "UFGS08"
      ],
      "phase": "Closeout",
      "evidenceRequired": true
    }
  ],
  "Emergency": [
    {
      "id": "G01",
      "title": "Approved basis and equipment identity",
      "criteria": "Match asset, location and ratings to the approved submittal and one-line. Record drawing revision.",
      "refs": [
        "OSHA403",
        "UFGS08"
      ],
      "phase": "Documentation",
      "evidenceRequired": true
    },
    {
      "id": "G02",
      "title": "Safe access and work controls",
      "criteria": "Verify the task\u2019s isolation, tagging and hazard-control record under BEI procedures before internal inspection.",
      "refs": [
        "OSHA417",
        "SAFETY"
      ],
      "phase": "Safety hold",
      "evidenceRequired": true
    },
    {
      "id": "G03",
      "title": "Equipment condition",
      "criteria": "No unresolved shipping damage, contamination, moisture or damaged insulation. Document any discrepancy.",
      "refs": [
        "OSHA403"
      ],
      "phase": "Installation",
      "evidenceRequired": false
    },
    {
      "id": "G04",
      "title": "Mounting and environment",
      "criteria": "Verify support, anchorage, enclosure suitability and unobstructed ventilation against approved details and OEM instructions.",
      "refs": [
        "OSHA403"
      ],
      "phase": "Installation",
      "evidenceRequired": false
    },
    {
      "id": "G05",
      "title": "Access and working space",
      "criteria": "Confirm required access, working space and guarding against the applicable project code and layout.",
      "refs": [
        "OSHA403"
      ],
      "phase": "Installation",
      "evidenceRequired": false
    },
    {
      "id": "G06",
      "title": "Wiring entries and identification",
      "criteria": "Inspect conductor identification, entry protection and specified penetration seals against approved installation details.",
      "refs": [
        "UFGS20"
      ],
      "phase": "Installation",
      "evidenceRequired": false
    },
    {
      "id": "G07",
      "title": "Grounding and bonding",
      "criteria": "Verify the installed grounding/bonding arrangement matches the approved design; do not assume a neutral bond is required.",
      "refs": [
        "UFGS20",
        "OSHA403"
      ],
      "phase": "Installation",
      "evidenceRequired": false
    },
    {
      "id": "G08",
      "title": "Connection quality and torque record",
      "criteria": "Record exact OEM torque reference, tool/calibration ID and completed termination-log reference. Do not apply generic torque values.",
      "refs": [
        "OSHA403"
      ],
      "phase": "Installation",
      "evidenceRequired": true
    },
    {
      "id": "G09",
      "title": "Equipment and circuit labels",
      "criteria": "Verify durable equipment, source and disconnect identification and project-required warning labels.",
      "refs": [
        "OSHA403"
      ],
      "phase": "Installation",
      "evidenceRequired": false
    },
    {
      "id": "G10",
      "title": "Covers and final condition",
      "criteria": "Inspect cleanliness, required barriers, filler plates and secured covers after work is complete.",
      "refs": [
        "OSHA403"
      ],
      "phase": "Installation",
      "evidenceRequired": false
    },
    {
      "id": "G11",
      "title": "Project acceptance evidence",
      "criteria": "Identify required test reports and reviewer disposition. Unperformed or failed required tests remain open; missing work is not N/A.",
      "refs": [
        "UFGS08"
      ],
      "phase": "Test report hold",
      "evidenceRequired": true
    },
    {
      "id": "E01",
      "title": "Emergency classification",
      "criteria": "Verify emergency, legally required standby or optional standby classification from the approved design; record applicable requirements.",
      "refs": [
        "NFPA110"
      ],
      "phase": "Installation",
      "evidenceRequired": false
    },
    {
      "id": "E02",
      "title": "Source and circuit assignment",
      "criteria": "Confirm source/ATS designation and branch circuits match the emergency distribution drawings.",
      "refs": [
        "UFGS20"
      ],
      "phase": "Installation",
      "evidenceRequired": false
    },
    {
      "id": "E03",
      "title": "Separation and identification",
      "criteria": "Verify emergency-system wiring arrangements and identification against the project\u2019s adopted code and approved details.",
      "refs": [
        "UFGS20"
      ],
      "phase": "Installation",
      "evidenceRequired": false
    },
    {
      "id": "E04",
      "title": "Protective coordination review",
      "criteria": "Record approved protective-device settings and coordination-study reference for the required system classification.",
      "refs": [
        "UFGS28"
      ],
      "phase": "Test report hold",
      "evidenceRequired": true
    },
    {
      "id": "E05",
      "title": "Integrated operation evidence",
      "criteria": "Record witnessed loss-of-source, transfer and restoration results from the approved test plan.",
      "refs": [
        "UFGSATS"
      ],
      "phase": "Specialist test hold",
      "evidenceRequired": true
    },
    {
      "id": "E06",
      "title": "Emergency acceptance package",
      "criteria": "Record applicable emergency-system test report, deficiencies and reviewer disposition.",
      "refs": [
        "NFPA110"
      ],
      "phase": "Test report hold",
      "evidenceRequired": true
    },
    {
      "id": "C01",
      "title": "Deficiencies and turnover disposition",
      "criteria": "Record open items, retest references and authorized project-review disposition. Checklist completion is not an energization release.",
      "refs": [
        "UFGS08"
      ],
      "phase": "Closeout",
      "evidenceRequired": true
    }
  ],
  "Isolation": [
    {
      "id": "G01",
      "title": "Approved basis and equipment identity",
      "criteria": "Match asset, location and ratings to the approved submittal and one-line. Record drawing revision.",
      "refs": [
        "OSHA403",
        "UFGS08"
      ],
      "phase": "Documentation",
      "evidenceRequired": true
    },
    {
      "id": "G02",
      "title": "Safe access and work controls",
      "criteria": "Verify the task\u2019s isolation, tagging and hazard-control record under BEI procedures before internal inspection.",
      "refs": [
        "OSHA417",
        "SAFETY"
      ],
      "phase": "Safety hold",
      "evidenceRequired": true
    },
    {
      "id": "G03",
      "title": "Equipment condition",
      "criteria": "No unresolved shipping damage, contamination, moisture or damaged insulation. Document any discrepancy.",
      "refs": [
        "OSHA403"
      ],
      "phase": "Installation",
      "evidenceRequired": false
    },
    {
      "id": "G04",
      "title": "Mounting and environment",
      "criteria": "Verify support, anchorage, enclosure suitability and unobstructed ventilation against approved details and OEM instructions.",
      "refs": [
        "OSHA403"
      ],
      "phase": "Installation",
      "evidenceRequired": false
    },
    {
      "id": "G05",
      "title": "Access and working space",
      "criteria": "Confirm required access, working space and guarding against the applicable project code and layout.",
      "refs": [
        "OSHA403"
      ],
      "phase": "Installation",
      "evidenceRequired": false
    },
    {
      "id": "G06",
      "title": "Wiring entries and identification",
      "criteria": "Inspect conductor identification, entry protection and specified penetration seals against approved installation details.",
      "refs": [
        "UFGS20"
      ],
      "phase": "Installation",
      "evidenceRequired": false
    },
    {
      "id": "G07",
      "title": "Grounding and bonding",
      "criteria": "Verify the installed grounding/bonding arrangement matches the approved design; do not assume a neutral bond is required.",
      "refs": [
        "UFGS20",
        "OSHA403"
      ],
      "phase": "Installation",
      "evidenceRequired": false
    },
    {
      "id": "G08",
      "title": "Connection quality and torque record",
      "criteria": "Record exact OEM torque reference, tool/calibration ID and completed termination-log reference. Do not apply generic torque values.",
      "refs": [
        "OSHA403"
      ],
      "phase": "Installation",
      "evidenceRequired": true
    },
    {
      "id": "G09",
      "title": "Equipment and circuit labels",
      "criteria": "Verify durable equipment, source and disconnect identification and project-required warning labels.",
      "refs": [
        "OSHA403"
      ],
      "phase": "Installation",
      "evidenceRequired": false
    },
    {
      "id": "G10",
      "title": "Covers and final condition",
      "criteria": "Inspect cleanliness, required barriers, filler plates and secured covers after work is complete.",
      "refs": [
        "OSHA403"
      ],
      "phase": "Installation",
      "evidenceRequired": false
    },
    {
      "id": "G11",
      "title": "Project acceptance evidence",
      "criteria": "Identify required test reports and reviewer disposition. Unperformed or failed required tests remain open; missing work is not N/A.",
      "refs": [
        "UFGS08"
      ],
      "phase": "Test report hold",
      "evidenceRequired": true
    },
    {
      "id": "I01",
      "title": "Healthcare isolated-power scope",
      "criteria": "Confirm this is a healthcare isolated-power system, not a general isolation transformer. Verify approved room and system designation.",
      "refs": [
        "IP"
      ],
      "phase": "Installation",
      "evidenceRequired": false
    },
    {
      "id": "I02",
      "title": "Transformer and distribution assembly",
      "criteria": "Compare isolation transformer, primary protection and branch assembly to approved OEM data.",
      "refs": [
        "IP"
      ],
      "phase": "Installation",
      "evidenceRequired": false
    },
    {
      "id": "I03",
      "title": "Isolated secondary and reference ground",
      "criteria": "Verify secondary-conductor and reference-ground arrangement against the exact approved wiring diagram.",
      "refs": [
        "IP"
      ],
      "phase": "Installation",
      "evidenceRequired": false
    },
    {
      "id": "I04",
      "title": "LIM and remote wiring",
      "criteria": "Verify installed LIM model, grounding connections and remote indicators against its manual.",
      "refs": [
        "LIM"
      ],
      "phase": "Installation",
      "evidenceRequired": false
    },
    {
      "id": "I05",
      "title": "LIM alarm and settings report",
      "criteria": "Record qualified-person test results for local/remote indications and approved settings. Do not treat the test button as full system acceptance.",
      "refs": [
        "LIM"
      ],
      "phase": "Specialist test hold",
      "evidenceRequired": true
    },
    {
      "id": "I06",
      "title": "Isolated-system acceptance report",
      "criteria": "Reference the healthcare acceptance procedure, measured results, limits and qualified specialist report under the project-adopted NFPA 99 edition.",
      "refs": [
        "NFPA99"
      ],
      "phase": "Specialist test hold",
      "evidenceRequired": true
    },
    {
      "id": "C01",
      "title": "Deficiencies and turnover disposition",
      "criteria": "Record open items, retest references and authorized project-review disposition. Checklist completion is not an energization release.",
      "refs": [
        "UFGS08"
      ],
      "phase": "Closeout",
      "evidenceRequired": true
    }
  ],
  "Transformer": [
    {
      "id": "G01",
      "title": "Approved basis and equipment identity",
      "criteria": "Match asset, location and ratings to the approved submittal and one-line. Record drawing revision.",
      "refs": [
        "OSHA403",
        "UFGS08"
      ],
      "phase": "Documentation",
      "evidenceRequired": true
    },
    {
      "id": "G02",
      "title": "Safe access and work controls",
      "criteria": "Verify the task\u2019s isolation, tagging and hazard-control record under BEI procedures before internal inspection.",
      "refs": [
        "OSHA417",
        "SAFETY"
      ],
      "phase": "Safety hold",
      "evidenceRequired": true
    },
    {
      "id": "G03",
      "title": "Equipment condition",
      "criteria": "No unresolved shipping damage, contamination, moisture or damaged insulation. Document any discrepancy.",
      "refs": [
        "OSHA403"
      ],
      "phase": "Installation",
      "evidenceRequired": false
    },
    {
      "id": "G04",
      "title": "Mounting and environment",
      "criteria": "Verify support, anchorage, enclosure suitability and unobstructed ventilation against approved details and OEM instructions.",
      "refs": [
        "OSHA403"
      ],
      "phase": "Installation",
      "evidenceRequired": false
    },
    {
      "id": "G05",
      "title": "Access and working space",
      "criteria": "Confirm required access, working space and guarding against the applicable project code and layout.",
      "refs": [
        "OSHA403"
      ],
      "phase": "Installation",
      "evidenceRequired": false
    },
    {
      "id": "G06",
      "title": "Wiring entries and identification",
      "criteria": "Inspect conductor identification, entry protection and specified penetration seals against approved installation details.",
      "refs": [
        "UFGS20"
      ],
      "phase": "Installation",
      "evidenceRequired": false
    },
    {
      "id": "G07",
      "title": "Grounding and bonding",
      "criteria": "Verify the installed grounding/bonding arrangement matches the approved design; do not assume a neutral bond is required.",
      "refs": [
        "UFGS20",
        "OSHA403"
      ],
      "phase": "Installation",
      "evidenceRequired": false
    },
    {
      "id": "G08",
      "title": "Connection quality and torque record",
      "criteria": "Record exact OEM torque reference, tool/calibration ID and completed termination-log reference. Do not apply generic torque values.",
      "refs": [
        "OSHA403"
      ],
      "phase": "Installation",
      "evidenceRequired": true
    },
    {
      "id": "G09",
      "title": "Equipment and circuit labels",
      "criteria": "Verify durable equipment, source and disconnect identification and project-required warning labels.",
      "refs": [
        "OSHA403"
      ],
      "phase": "Installation",
      "evidenceRequired": false
    },
    {
      "id": "G10",
      "title": "Covers and final condition",
      "criteria": "Inspect cleanliness, required barriers, filler plates and secured covers after work is complete.",
      "refs": [
        "OSHA403"
      ],
      "phase": "Installation",
      "evidenceRequired": false
    },
    {
      "id": "G11",
      "title": "Project acceptance evidence",
      "criteria": "Identify required test reports and reviewer disposition. Unperformed or failed required tests remain open; missing work is not N/A.",
      "refs": [
        "UFGS08"
      ],
      "phase": "Test report hold",
      "evidenceRequired": true
    },
    {
      "id": "T01",
      "title": "Transformer scope",
      "criteria": "Confirm low-voltage dry-type construction. Liquid-filled or medium-voltage equipment requires a different approved procedure.",
      "refs": [
        "TX"
      ],
      "phase": "Installation",
      "evidenceRequired": false
    },
    {
      "id": "T02",
      "title": "Ratings and connection",
      "criteria": "Verify kVA, primary/secondary voltages and nameplate connection diagram against approved design.",
      "refs": [
        "TX"
      ],
      "phase": "Installation",
      "evidenceRequired": false
    },
    {
      "id": "T03",
      "title": "Tap and neutral configuration",
      "criteria": "Record approved tap position and separately derived-system bonding arrangement; verify unused leads are managed per OEM.",
      "refs": [
        "TX"
      ],
      "phase": "Installation",
      "evidenceRequired": false
    },
    {
      "id": "T04",
      "title": "Ventilation and vibration provisions",
      "criteria": "Verify nameplate clearances, mounting orientation and specified sound/vibration provisions.",
      "refs": [
        "TX"
      ],
      "phase": "Installation",
      "evidenceRequired": false
    },
    {
      "id": "T05",
      "title": "Transformer acceptance test evidence",
      "criteria": "Record the qualified testing organization\u2019s required test report and criteria. Test scope depends on transformer construction and project specification.",
      "refs": [
        "UFGS08"
      ],
      "phase": "Specialist test hold",
      "evidenceRequired": true
    },
    {
      "id": "T06",
      "title": "Authorized startup voltage report",
      "criteria": "Record phase/secondary voltage and operating observations from the authorized startup report against OEM/project limits.",
      "refs": [
        "TX"
      ],
      "phase": "Specialist test hold",
      "evidenceRequired": true
    },
    {
      "id": "C01",
      "title": "Deficiencies and turnover disposition",
      "criteria": "Record open items, retest references and authorized project-review disposition. Checklist completion is not an energization release.",
      "refs": [
        "UFGS08"
      ],
      "phase": "Closeout",
      "evidenceRequired": true
    }
  ],
  "Generator": [
    {
      "id": "G01",
      "title": "Approved basis and equipment identity",
      "criteria": "Match asset, location and ratings to the approved submittal and one-line. Record drawing revision.",
      "refs": [
        "OSHA403",
        "UFGS08"
      ],
      "phase": "Documentation",
      "evidenceRequired": true
    },
    {
      "id": "G02",
      "title": "Safe access and work controls",
      "criteria": "Verify the task\u2019s isolation, tagging and hazard-control record under BEI procedures before internal inspection.",
      "refs": [
        "OSHA417",
        "SAFETY"
      ],
      "phase": "Safety hold",
      "evidenceRequired": true
    },
    {
      "id": "G03",
      "title": "Equipment condition",
      "criteria": "No unresolved shipping damage, contamination, moisture or damaged insulation. Document any discrepancy.",
      "refs": [
        "OSHA403"
      ],
      "phase": "Installation",
      "evidenceRequired": false
    },
    {
      "id": "G04",
      "title": "Mounting and environment",
      "criteria": "Verify support, anchorage, enclosure suitability and unobstructed ventilation against approved details and OEM instructions.",
      "refs": [
        "OSHA403"
      ],
      "phase": "Installation",
      "evidenceRequired": false
    },
    {
      "id": "G05",
      "title": "Access and working space",
      "criteria": "Confirm required access, working space and guarding against the applicable project code and layout.",
      "refs": [
        "OSHA403"
      ],
      "phase": "Installation",
      "evidenceRequired": false
    },
    {
      "id": "G06",
      "title": "Wiring entries and identification",
      "criteria": "Inspect conductor identification, entry protection and specified penetration seals against approved installation details.",
      "refs": [
        "UFGS20"
      ],
      "phase": "Installation",
      "evidenceRequired": false
    },
    {
      "id": "G07",
      "title": "Grounding and bonding",
      "criteria": "Verify the installed grounding/bonding arrangement matches the approved design; do not assume a neutral bond is required.",
      "refs": [
        "UFGS20",
        "OSHA403"
      ],
      "phase": "Installation",
      "evidenceRequired": false
    },
    {
      "id": "G08",
      "title": "Connection quality and torque record",
      "criteria": "Record exact OEM torque reference, tool/calibration ID and completed termination-log reference. Do not apply generic torque values.",
      "refs": [
        "OSHA403"
      ],
      "phase": "Installation",
      "evidenceRequired": true
    },
    {
      "id": "G09",
      "title": "Equipment and circuit labels",
      "criteria": "Verify durable equipment, source and disconnect identification and project-required warning labels.",
      "refs": [
        "OSHA403"
      ],
      "phase": "Installation",
      "evidenceRequired": false
    },
    {
      "id": "G10",
      "title": "Covers and final condition",
      "criteria": "Inspect cleanliness, required barriers, filler plates and secured covers after work is complete.",
      "refs": [
        "OSHA403"
      ],
      "phase": "Installation",
      "evidenceRequired": false
    },
    {
      "id": "G11",
      "title": "Project acceptance evidence",
      "criteria": "Identify required test reports and reviewer disposition. Unperformed or failed required tests remain open; missing work is not N/A.",
      "refs": [
        "UFGS08"
      ],
      "phase": "Test report hold",
      "evidenceRequired": true
    },
    {
      "id": "GEN01",
      "title": "Generator and auxiliary interfaces",
      "criteria": "Verify approved capacity, voltage, source configuration and fuel/cooling/exhaust interface sign-offs.",
      "refs": [
        "UFGSGEN"
      ],
      "phase": "Installation",
      "evidenceRequired": false
    },
    {
      "id": "GEN02",
      "title": "Starting and control readiness",
      "criteria": "Confirm documented battery, charger, starting, control and supervisory readiness.",
      "refs": [
        "UFGSGEN"
      ],
      "phase": "Installation",
      "evidenceRequired": false
    },
    {
      "id": "GEN03",
      "title": "Electrical test package",
      "criteria": "Record qualified specialist electrical-test reports and disposition before startup.",
      "refs": [
        "UFGS08"
      ],
      "phase": "Test report hold",
      "evidenceRequired": true
    },
    {
      "id": "GEN04",
      "title": "Protection and shutdown results",
      "criteria": "Record witnessed alarm, emergency-stop and shutdown test report references.",
      "refs": [
        "UFGSGEN"
      ],
      "phase": "Specialist test hold",
      "evidenceRequired": true
    },
    {
      "id": "GEN05",
      "title": "Load and performance results",
      "criteria": "Record approved load profile/duration, measured voltage/frequency and acceptance report. No universal load or time is assumed.",
      "refs": [
        "UFGSGEN"
      ],
      "phase": "Specialist test hold",
      "evidenceRequired": true
    },
    {
      "id": "GEN06",
      "title": "Emergency-system integration",
      "criteria": "Record applicable transfer, start-time, restoration and remote-annunciation evidence under the project emergency-system test plan.",
      "refs": [
        "NFPA110"
      ],
      "phase": "Specialist test hold",
      "evidenceRequired": true
    },
    {
      "id": "C01",
      "title": "Deficiencies and turnover disposition",
      "criteria": "Record open items, retest references and authorized project-review disposition. Checklist completion is not an energization release.",
      "refs": [
        "UFGS08"
      ],
      "phase": "Closeout",
      "evidenceRequired": true
    }
  ],
  "Docking station": [
    {
      "id": "G01",
      "title": "Approved basis and equipment identity",
      "criteria": "Match asset, location and ratings to the approved submittal and one-line. Record drawing revision.",
      "refs": [
        "OSHA403",
        "UFGS08"
      ],
      "phase": "Documentation",
      "evidenceRequired": true
    },
    {
      "id": "G02",
      "title": "Safe access and work controls",
      "criteria": "Verify the task\u2019s isolation, tagging and hazard-control record under BEI procedures before internal inspection.",
      "refs": [
        "OSHA417",
        "SAFETY"
      ],
      "phase": "Safety hold",
      "evidenceRequired": true
    },
    {
      "id": "G03",
      "title": "Equipment condition",
      "criteria": "No unresolved shipping damage, contamination, moisture or damaged insulation. Document any discrepancy.",
      "refs": [
        "OSHA403"
      ],
      "phase": "Installation",
      "evidenceRequired": false
    },
    {
      "id": "G04",
      "title": "Mounting and environment",
      "criteria": "Verify support, anchorage, enclosure suitability and unobstructed ventilation against approved details and OEM instructions.",
      "refs": [
        "OSHA403"
      ],
      "phase": "Installation",
      "evidenceRequired": false
    },
    {
      "id": "G05",
      "title": "Access and working space",
      "criteria": "Confirm required access, working space and guarding against the applicable project code and layout.",
      "refs": [
        "OSHA403"
      ],
      "phase": "Installation",
      "evidenceRequired": false
    },
    {
      "id": "G06",
      "title": "Wiring entries and identification",
      "criteria": "Inspect conductor identification, entry protection and specified penetration seals against approved installation details.",
      "refs": [
        "UFGS20"
      ],
      "phase": "Installation",
      "evidenceRequired": false
    },
    {
      "id": "G07",
      "title": "Grounding and bonding",
      "criteria": "Verify the installed grounding/bonding arrangement matches the approved design; do not assume a neutral bond is required.",
      "refs": [
        "UFGS20",
        "OSHA403"
      ],
      "phase": "Installation",
      "evidenceRequired": false
    },
    {
      "id": "G08",
      "title": "Connection quality and torque record",
      "criteria": "Record exact OEM torque reference, tool/calibration ID and completed termination-log reference. Do not apply generic torque values.",
      "refs": [
        "OSHA403"
      ],
      "phase": "Installation",
      "evidenceRequired": true
    },
    {
      "id": "G09",
      "title": "Equipment and circuit labels",
      "criteria": "Verify durable equipment, source and disconnect identification and project-required warning labels.",
      "refs": [
        "OSHA403"
      ],
      "phase": "Installation",
      "evidenceRequired": false
    },
    {
      "id": "G10",
      "title": "Covers and final condition",
      "criteria": "Inspect cleanliness, required barriers, filler plates and secured covers after work is complete.",
      "refs": [
        "OSHA403"
      ],
      "phase": "Installation",
      "evidenceRequired": false
    },
    {
      "id": "G11",
      "title": "Project acceptance evidence",
      "criteria": "Identify required test reports and reviewer disposition. Unperformed or failed required tests remain open; missing work is not N/A.",
      "refs": [
        "UFGS08"
      ],
      "phase": "Test report hold",
      "evidenceRequired": true
    },
    {
      "id": "D01",
      "title": "Docking-station configuration",
      "criteria": "Verify approved input/output function, ratings and exact model manual. This baseline covers generator quick-connect equipment.",
      "refs": [
        "DOCK"
      ],
      "phase": "Installation",
      "evidenceRequired": false
    },
    {
      "id": "D02",
      "title": "Source isolation arrangement",
      "criteria": "Confirm approved transfer/interlock arrangement and prevention of unintended source paralleling or backfeed.",
      "refs": [
        "UFGSATS"
      ],
      "phase": "Installation",
      "evidenceRequired": false
    },
    {
      "id": "D03",
      "title": "Connector and cable interface",
      "criteria": "Verify connector ratings, identification and cable arrangement against the installed OEM manual and approved design.",
      "refs": [
        "OSHA403"
      ],
      "phase": "Installation",
      "evidenceRequired": false
    },
    {
      "id": "D04",
      "title": "Enclosure and operating provisions",
      "criteria": "Verify specified outdoor suitability, covers, access and disconnect identification.",
      "refs": [
        "OSHA403"
      ],
      "phase": "Installation",
      "evidenceRequired": false
    },
    {
      "id": "D05",
      "title": "Approved connection procedure",
      "criteria": "Record exact OEM connection/disconnection and phase-verification procedure references; do not substitute this checklist for switching instructions.",
      "refs": [
        "DOCK"
      ],
      "phase": "Documentation",
      "evidenceRequired": true
    },
    {
      "id": "D06",
      "title": "Witnessed system demonstration",
      "criteria": "Record qualified-person interlock, phase-verification and transfer demonstration results under the approved test plan.",
      "refs": [
        "UFGSATS"
      ],
      "phase": "Specialist test hold",
      "evidenceRequired": true
    },
    {
      "id": "C01",
      "title": "Deficiencies and turnover disposition",
      "criteria": "Record open items, retest references and authorized project-review disposition. Checklist completion is not an energization release.",
      "refs": [
        "UFGS08"
      ],
      "phase": "Closeout",
      "evidenceRequired": true
    }
  ],
  "Switchgear": [
    {
      "id": "G01",
      "title": "Approved basis and equipment identity",
      "criteria": "Match asset, location and ratings to the approved submittal and one-line. Record drawing revision.",
      "refs": [
        "OSHA403",
        "UFGS08"
      ],
      "phase": "Documentation",
      "evidenceRequired": true
    },
    {
      "id": "G02",
      "title": "Safe access and work controls",
      "criteria": "Verify the task\u2019s isolation, tagging and hazard-control record under BEI procedures before internal inspection.",
      "refs": [
        "OSHA417",
        "SAFETY"
      ],
      "phase": "Safety hold",
      "evidenceRequired": true
    },
    {
      "id": "G03",
      "title": "Equipment condition",
      "criteria": "No unresolved shipping damage, contamination, moisture or damaged insulation. Document any discrepancy.",
      "refs": [
        "OSHA403"
      ],
      "phase": "Installation",
      "evidenceRequired": false
    },
    {
      "id": "G04",
      "title": "Mounting and environment",
      "criteria": "Verify support, anchorage, enclosure suitability and unobstructed ventilation against approved details and OEM instructions.",
      "refs": [
        "OSHA403"
      ],
      "phase": "Installation",
      "evidenceRequired": false
    },
    {
      "id": "G05",
      "title": "Access and working space",
      "criteria": "Confirm required access, working space and guarding against the applicable project code and layout.",
      "refs": [
        "OSHA403"
      ],
      "phase": "Installation",
      "evidenceRequired": false
    },
    {
      "id": "G06",
      "title": "Wiring entries and identification",
      "criteria": "Inspect conductor identification, entry protection and specified penetration seals against approved installation details.",
      "refs": [
        "UFGS20"
      ],
      "phase": "Installation",
      "evidenceRequired": false
    },
    {
      "id": "G07",
      "title": "Grounding and bonding",
      "criteria": "Verify the installed grounding/bonding arrangement matches the approved design; do not assume a neutral bond is required.",
      "refs": [
        "UFGS20",
        "OSHA403"
      ],
      "phase": "Installation",
      "evidenceRequired": false
    },
    {
      "id": "G08",
      "title": "Connection quality and torque record",
      "criteria": "Record exact OEM torque reference, tool/calibration ID and completed termination-log reference. Do not apply generic torque values.",
      "refs": [
        "OSHA403"
      ],
      "phase": "Installation",
      "evidenceRequired": true
    },
    {
      "id": "G09",
      "title": "Equipment and circuit labels",
      "criteria": "Verify durable equipment, source and disconnect identification and project-required warning labels.",
      "refs": [
        "OSHA403"
      ],
      "phase": "Installation",
      "evidenceRequired": false
    },
    {
      "id": "G10",
      "title": "Covers and final condition",
      "criteria": "Inspect cleanliness, required barriers, filler plates and secured covers after work is complete.",
      "refs": [
        "OSHA403"
      ],
      "phase": "Installation",
      "evidenceRequired": false
    },
    {
      "id": "G11",
      "title": "Project acceptance evidence",
      "criteria": "Identify required test reports and reviewer disposition. Unperformed or failed required tests remain open; missing work is not N/A.",
      "refs": [
        "UFGS08"
      ],
      "phase": "Test report hold",
      "evidenceRequired": true
    },
    {
      "id": "S01",
      "title": "Switchgear scope and ratings",
      "criteria": "Identify low-voltage assembly, bus and fault ratings against approved documents. MV gear requires a separate model-specific procedure.",
      "refs": [
        "OSHA403"
      ],
      "phase": "Installation",
      "evidenceRequired": false
    },
    {
      "id": "S02",
      "title": "Assembly and protection evidence",
      "criteria": "Record installed device/CT identification and approved settings-study reference.",
      "refs": [
        "UFGS28"
      ],
      "phase": "Test report hold",
      "evidenceRequired": true
    },
    {
      "id": "S03",
      "title": "Mechanical/interlock evidence",
      "criteria": "Record approved breaker, racking, shutter and source-interlock inspection/test references for applicable components.",
      "refs": [
        "UFGS28"
      ],
      "phase": "Specialist test hold",
      "evidenceRequired": true
    },
    {
      "id": "S04",
      "title": "Assembly acceptance test package",
      "criteria": "Record required insulation, connection-resistance, breaker, relay and instrumentation test reports with acceptance disposition.",
      "refs": [
        "UFGS08"
      ],
      "phase": "Specialist test hold",
      "evidenceRequired": true
    },
    {
      "id": "S05",
      "title": "System-function evidence",
      "criteria": "Record approved control, protection, trip and metering functional-test report references.",
      "refs": [
        "UFGS08"
      ],
      "phase": "Specialist test hold",
      "evidenceRequired": true
    },
    {
      "id": "C01",
      "title": "Deficiencies and turnover disposition",
      "criteria": "Record open items, retest references and authorized project-review disposition. Checklist completion is not an energization release.",
      "refs": [
        "UFGS08"
      ],
      "phase": "Closeout",
      "evidenceRequired": true
    }
  ],
  "Automatic transfer switch": [
    {
      "id": "G01",
      "title": "Approved basis and equipment identity",
      "criteria": "Match asset, location and ratings to the approved submittal and one-line. Record drawing revision.",
      "refs": [
        "OSHA403",
        "UFGS08"
      ],
      "phase": "Documentation",
      "evidenceRequired": true
    },
    {
      "id": "G02",
      "title": "Safe access and work controls",
      "criteria": "Verify the task\u2019s isolation, tagging and hazard-control record under BEI procedures before internal inspection.",
      "refs": [
        "OSHA417",
        "SAFETY"
      ],
      "phase": "Safety hold",
      "evidenceRequired": true
    },
    {
      "id": "G03",
      "title": "Equipment condition",
      "criteria": "No unresolved shipping damage, contamination, moisture or damaged insulation. Document any discrepancy.",
      "refs": [
        "OSHA403"
      ],
      "phase": "Installation",
      "evidenceRequired": false
    },
    {
      "id": "G04",
      "title": "Mounting and environment",
      "criteria": "Verify support, anchorage, enclosure suitability and unobstructed ventilation against approved details and OEM instructions.",
      "refs": [
        "OSHA403"
      ],
      "phase": "Installation",
      "evidenceRequired": false
    },
    {
      "id": "G05",
      "title": "Access and working space",
      "criteria": "Confirm required access, working space and guarding against the applicable project code and layout.",
      "refs": [
        "OSHA403"
      ],
      "phase": "Installation",
      "evidenceRequired": false
    },
    {
      "id": "G06",
      "title": "Wiring entries and identification",
      "criteria": "Inspect conductor identification, entry protection and specified penetration seals against approved installation details.",
      "refs": [
        "UFGS20"
      ],
      "phase": "Installation",
      "evidenceRequired": false
    },
    {
      "id": "G07",
      "title": "Grounding and bonding",
      "criteria": "Verify the installed grounding/bonding arrangement matches the approved design; do not assume a neutral bond is required.",
      "refs": [
        "UFGS20",
        "OSHA403"
      ],
      "phase": "Installation",
      "evidenceRequired": false
    },
    {
      "id": "G08",
      "title": "Connection quality and torque record",
      "criteria": "Record exact OEM torque reference, tool/calibration ID and completed termination-log reference. Do not apply generic torque values.",
      "refs": [
        "OSHA403"
      ],
      "phase": "Installation",
      "evidenceRequired": true
    },
    {
      "id": "G09",
      "title": "Equipment and circuit labels",
      "criteria": "Verify durable equipment, source and disconnect identification and project-required warning labels.",
      "refs": [
        "OSHA403"
      ],
      "phase": "Installation",
      "evidenceRequired": false
    },
    {
      "id": "G10",
      "title": "Covers and final condition",
      "criteria": "Inspect cleanliness, required barriers, filler plates and secured covers after work is complete.",
      "refs": [
        "OSHA403"
      ],
      "phase": "Installation",
      "evidenceRequired": false
    },
    {
      "id": "G11",
      "title": "Project acceptance evidence",
      "criteria": "Identify required test reports and reviewer disposition. Unperformed or failed required tests remain open; missing work is not N/A.",
      "refs": [
        "UFGS08"
      ],
      "phase": "Test report hold",
      "evidenceRequired": true
    },
    {
      "id": "A01",
      "title": "Source and neutral arrangement",
      "criteria": "Verify normal/alternate source, poles, neutral configuration and approved system connection.",
      "refs": [
        "UFGSATS"
      ],
      "phase": "Installation",
      "evidenceRequired": false
    },
    {
      "id": "A02",
      "title": "Mechanical readiness",
      "criteria": "Verify OEM-required condition, warnings and qualified-person transfer/interlock inspection evidence.",
      "refs": [
        "UFGSATS"
      ],
      "phase": "Installation",
      "evidenceRequired": false
    },
    {
      "id": "A03",
      "title": "Electrical test package",
      "criteria": "Record contact/insulation test reports, approved limits and applicable ground-fault/protection results.",
      "refs": [
        "UFGSATS"
      ],
      "phase": "Specialist test hold",
      "evidenceRequired": true
    },
    {
      "id": "A04",
      "title": "Controller setup",
      "criteria": "Record approved sensing, timer, relay and engine-start settings and verification report.",
      "refs": [
        "UFGSATS"
      ],
      "phase": "Specialist test hold",
      "evidenceRequired": true
    },
    {
      "id": "A05",
      "title": "Transfer and restoration sequence",
      "criteria": "Record witnessed source-failure, transfer, retransfer and shutdown results against the approved sequence.",
      "refs": [
        "UFGSATS"
      ],
      "phase": "Specialist test hold",
      "evidenceRequired": true
    },
    {
      "id": "A06",
      "title": "Interfaces and bypass operation",
      "criteria": "Record applicable bypass/isolation, load-shed, annunciation and associated system-test evidence.",
      "refs": [
        "UFGSATS"
      ],
      "phase": "Specialist test hold",
      "evidenceRequired": true
    },
    {
      "id": "C01",
      "title": "Deficiencies and turnover disposition",
      "criteria": "Record open items, retest references and authorized project-review disposition. Checklist completion is not an energization release.",
      "refs": [
        "UFGS08"
      ],
      "phase": "Closeout",
      "evidenceRequired": true
    }
  ],
  "UPS": [
    {
      "id": "G01",
      "title": "Approved basis and equipment identity",
      "criteria": "Match asset, location and ratings to the approved submittal and one-line. Record drawing revision.",
      "refs": [
        "OSHA403",
        "UFGS08"
      ],
      "phase": "Documentation",
      "evidenceRequired": true
    },
    {
      "id": "G02",
      "title": "Safe access and work controls",
      "criteria": "Verify the task\u2019s isolation, tagging and hazard-control record under BEI procedures before internal inspection.",
      "refs": [
        "OSHA417",
        "SAFETY"
      ],
      "phase": "Safety hold",
      "evidenceRequired": true
    },
    {
      "id": "G03",
      "title": "Equipment condition",
      "criteria": "No unresolved shipping damage, contamination, moisture or damaged insulation. Document any discrepancy.",
      "refs": [
        "OSHA403"
      ],
      "phase": "Installation",
      "evidenceRequired": false
    },
    {
      "id": "G04",
      "title": "Mounting and environment",
      "criteria": "Verify support, anchorage, enclosure suitability and unobstructed ventilation against approved details and OEM instructions.",
      "refs": [
        "OSHA403"
      ],
      "phase": "Installation",
      "evidenceRequired": false
    },
    {
      "id": "G05",
      "title": "Access and working space",
      "criteria": "Confirm required access, working space and guarding against the applicable project code and layout.",
      "refs": [
        "OSHA403"
      ],
      "phase": "Installation",
      "evidenceRequired": false
    },
    {
      "id": "G06",
      "title": "Wiring entries and identification",
      "criteria": "Inspect conductor identification, entry protection and specified penetration seals against approved installation details.",
      "refs": [
        "UFGS20"
      ],
      "phase": "Installation",
      "evidenceRequired": false
    },
    {
      "id": "G07",
      "title": "Grounding and bonding",
      "criteria": "Verify the installed grounding/bonding arrangement matches the approved design; do not assume a neutral bond is required.",
      "refs": [
        "UFGS20",
        "OSHA403"
      ],
      "phase": "Installation",
      "evidenceRequired": false
    },
    {
      "id": "G08",
      "title": "Connection quality and torque record",
      "criteria": "Record exact OEM torque reference, tool/calibration ID and completed termination-log reference. Do not apply generic torque values.",
      "refs": [
        "OSHA403"
      ],
      "phase": "Installation",
      "evidenceRequired": true
    },
    {
      "id": "G09",
      "title": "Equipment and circuit labels",
      "criteria": "Verify durable equipment, source and disconnect identification and project-required warning labels.",
      "refs": [
        "OSHA403"
      ],
      "phase": "Installation",
      "evidenceRequired": false
    },
    {
      "id": "G10",
      "title": "Covers and final condition",
      "criteria": "Inspect cleanliness, required barriers, filler plates and secured covers after work is complete.",
      "refs": [
        "OSHA403"
      ],
      "phase": "Installation",
      "evidenceRequired": false
    },
    {
      "id": "G11",
      "title": "Project acceptance evidence",
      "criteria": "Identify required test reports and reviewer disposition. Unperformed or failed required tests remain open; missing work is not N/A.",
      "refs": [
        "UFGS08"
      ],
      "phase": "Test report hold",
      "evidenceRequired": true
    },
    {
      "id": "U01",
      "title": "Exact UPS configuration",
      "criteria": "Record OEM model, capacity, bypass arrangement and associated cabinet identification.",
      "refs": [
        "UPS"
      ],
      "phase": "Installation",
      "evidenceRequired": false
    },
    {
      "id": "U02",
      "title": "Installation environment",
      "criteria": "Confirm specified access, cooling, housekeeping and cabinet placement.",
      "refs": [
        "UPS"
      ],
      "phase": "Installation",
      "evidenceRequired": false
    },
    {
      "id": "U03",
      "title": "Battery and disconnect readiness",
      "criteria": "Verify approved battery polarity/ratings, disconnect and inter-cabinet control installation evidence.",
      "refs": [
        "UPS"
      ],
      "phase": "Installation",
      "evidenceRequired": false
    },
    {
      "id": "U04",
      "title": "Safety controls and interfaces",
      "criteria": "Record applicable REPO, alarms, safety shields and interface installation checks against the OEM checklist.",
      "refs": [
        "UPS"
      ],
      "phase": "Installation",
      "evidenceRequired": false
    },
    {
      "id": "U05",
      "title": "OEM installation checklist",
      "criteria": "Reference the completed checklist for the exact UPS model; this BEI form does not replace it.",
      "refs": [
        "UPS"
      ],
      "phase": "Test report hold",
      "evidenceRequired": true
    },
    {
      "id": "U06",
      "title": "Authorized commissioning",
      "criteria": "Record OEM-required authorized startup and operating-mode verification report before critical-load service.",
      "refs": [
        "UPS"
      ],
      "phase": "Specialist test hold",
      "evidenceRequired": true
    },
    {
      "id": "C01",
      "title": "Deficiencies and turnover disposition",
      "criteria": "Record open items, retest references and authorized project-review disposition. Checklist completion is not an energization release.",
      "refs": [
        "UFGS08"
      ],
      "phase": "Closeout",
      "evidenceRequired": true
    }
  ],
  "Disconnect": [
    {
      "id": "G01",
      "title": "Approved basis and equipment identity",
      "criteria": "Match asset, location and ratings to the approved submittal and one-line. Record drawing revision.",
      "refs": [
        "OSHA403",
        "UFGS08"
      ],
      "phase": "Documentation",
      "evidenceRequired": true
    },
    {
      "id": "G02",
      "title": "Safe access and work controls",
      "criteria": "Verify the task\u2019s isolation, tagging and hazard-control record under BEI procedures before internal inspection.",
      "refs": [
        "OSHA417",
        "SAFETY"
      ],
      "phase": "Safety hold",
      "evidenceRequired": true
    },
    {
      "id": "G03",
      "title": "Equipment condition",
      "criteria": "No unresolved shipping damage, contamination, moisture or damaged insulation. Document any discrepancy.",
      "refs": [
        "OSHA403"
      ],
      "phase": "Installation",
      "evidenceRequired": false
    },
    {
      "id": "G04",
      "title": "Mounting and environment",
      "criteria": "Verify support, anchorage, enclosure suitability and unobstructed ventilation against approved details and OEM instructions.",
      "refs": [
        "OSHA403"
      ],
      "phase": "Installation",
      "evidenceRequired": false
    },
    {
      "id": "G05",
      "title": "Access and working space",
      "criteria": "Confirm required access, working space and guarding against the applicable project code and layout.",
      "refs": [
        "OSHA403"
      ],
      "phase": "Installation",
      "evidenceRequired": false
    },
    {
      "id": "G06",
      "title": "Wiring entries and identification",
      "criteria": "Inspect conductor identification, entry protection and specified penetration seals against approved installation details.",
      "refs": [
        "UFGS20"
      ],
      "phase": "Installation",
      "evidenceRequired": false
    },
    {
      "id": "G07",
      "title": "Grounding and bonding",
      "criteria": "Verify the installed grounding/bonding arrangement matches the approved design; do not assume a neutral bond is required.",
      "refs": [
        "UFGS20",
        "OSHA403"
      ],
      "phase": "Installation",
      "evidenceRequired": false
    },
    {
      "id": "G08",
      "title": "Connection quality and torque record",
      "criteria": "Record exact OEM torque reference, tool/calibration ID and completed termination-log reference. Do not apply generic torque values.",
      "refs": [
        "OSHA403"
      ],
      "phase": "Installation",
      "evidenceRequired": true
    },
    {
      "id": "G09",
      "title": "Equipment and circuit labels",
      "criteria": "Verify durable equipment, source and disconnect identification and project-required warning labels.",
      "refs": [
        "OSHA403"
      ],
      "phase": "Installation",
      "evidenceRequired": false
    },
    {
      "id": "G10",
      "title": "Covers and final condition",
      "criteria": "Inspect cleanliness, required barriers, filler plates and secured covers after work is complete.",
      "refs": [
        "OSHA403"
      ],
      "phase": "Installation",
      "evidenceRequired": false
    },
    {
      "id": "G11",
      "title": "Project acceptance evidence",
      "criteria": "Identify required test reports and reviewer disposition. Unperformed or failed required tests remain open; missing work is not N/A.",
      "refs": [
        "UFGS08"
      ],
      "phase": "Test report hold",
      "evidenceRequired": true
    },
    {
      "id": "DS01",
      "title": "Switch and fuse ratings",
      "criteria": "Verify disconnect rating, fuse class/rating and fault-duty suitability against the approved circuit.",
      "refs": [
        "OSHA403"
      ],
      "phase": "Installation",
      "evidenceRequired": false
    },
    {
      "id": "DS02",
      "title": "Mechanism and interlocks",
      "criteria": "Verify applicable mechanical condition, indicators and interlock inspection record.",
      "refs": [
        "UFGS28"
      ],
      "phase": "Installation",
      "evidenceRequired": false
    },
    {
      "id": "DS03",
      "title": "Neutral and equipment ground",
      "criteria": "Confirm approved neutral-pole and grounding arrangements for this application.",
      "refs": [
        "UFGS20"
      ],
      "phase": "Installation",
      "evidenceRequired": false
    },
    {
      "id": "DS04",
      "title": "Switch acceptance evidence",
      "criteria": "Record required contact, insulation, fuse and protective-device test reports and acceptance criteria.",
      "refs": [
        "UFGS28"
      ],
      "phase": "Specialist test hold",
      "evidenceRequired": true
    },
    {
      "id": "DS05",
      "title": "Final circuit identification",
      "criteria": "Confirm served equipment, source and lock/tag provisions match approved operating information.",
      "refs": [
        "OSHA403"
      ],
      "phase": "Installation",
      "evidenceRequired": false
    },
    {
      "id": "C01",
      "title": "Deficiencies and turnover disposition",
      "criteria": "Record open items, retest references and authorized project-review disposition. Checklist completion is not an energization release.",
      "refs": [
        "UFGS08"
      ],
      "phase": "Closeout",
      "evidenceRequired": true
    }
  ],
  "Motor control center": [
    {
      "id": "G01",
      "title": "Approved basis and equipment identity",
      "criteria": "Match asset, location and ratings to the approved submittal and one-line. Record drawing revision.",
      "refs": [
        "OSHA403",
        "UFGS08"
      ],
      "phase": "Documentation",
      "evidenceRequired": true
    },
    {
      "id": "G02",
      "title": "Safe access and work controls",
      "criteria": "Verify the task\u2019s isolation, tagging and hazard-control record under BEI procedures before internal inspection.",
      "refs": [
        "OSHA417",
        "SAFETY"
      ],
      "phase": "Safety hold",
      "evidenceRequired": true
    },
    {
      "id": "G03",
      "title": "Equipment condition",
      "criteria": "No unresolved shipping damage, contamination, moisture or damaged insulation. Document any discrepancy.",
      "refs": [
        "OSHA403"
      ],
      "phase": "Installation",
      "evidenceRequired": false
    },
    {
      "id": "G04",
      "title": "Mounting and environment",
      "criteria": "Verify support, anchorage, enclosure suitability and unobstructed ventilation against approved details and OEM instructions.",
      "refs": [
        "OSHA403"
      ],
      "phase": "Installation",
      "evidenceRequired": false
    },
    {
      "id": "G05",
      "title": "Access and working space",
      "criteria": "Confirm required access, working space and guarding against the applicable project code and layout.",
      "refs": [
        "OSHA403"
      ],
      "phase": "Installation",
      "evidenceRequired": false
    },
    {
      "id": "G06",
      "title": "Wiring entries and identification",
      "criteria": "Inspect conductor identification, entry protection and specified penetration seals against approved installation details.",
      "refs": [
        "UFGS20"
      ],
      "phase": "Installation",
      "evidenceRequired": false
    },
    {
      "id": "G07",
      "title": "Grounding and bonding",
      "criteria": "Verify the installed grounding/bonding arrangement matches the approved design; do not assume a neutral bond is required.",
      "refs": [
        "UFGS20",
        "OSHA403"
      ],
      "phase": "Installation",
      "evidenceRequired": false
    },
    {
      "id": "G08",
      "title": "Connection quality and torque record",
      "criteria": "Record exact OEM torque reference, tool/calibration ID and completed termination-log reference. Do not apply generic torque values.",
      "refs": [
        "OSHA403"
      ],
      "phase": "Installation",
      "evidenceRequired": true
    },
    {
      "id": "G09",
      "title": "Equipment and circuit labels",
      "criteria": "Verify durable equipment, source and disconnect identification and project-required warning labels.",
      "refs": [
        "OSHA403"
      ],
      "phase": "Installation",
      "evidenceRequired": false
    },
    {
      "id": "G10",
      "title": "Covers and final condition",
      "criteria": "Inspect cleanliness, required barriers, filler plates and secured covers after work is complete.",
      "refs": [
        "OSHA403"
      ],
      "phase": "Installation",
      "evidenceRequired": false
    },
    {
      "id": "G11",
      "title": "Project acceptance evidence",
      "criteria": "Identify required test reports and reviewer disposition. Unperformed or failed required tests remain open; missing work is not N/A.",
      "refs": [
        "UFGS08"
      ],
      "phase": "Test report hold",
      "evidenceRequired": true
    },
    {
      "id": "M01",
      "title": "MCC and bucket schedule",
      "criteria": "Verify installed units, control-voltage arrangement and circuit assignments against approved drawings.",
      "refs": [
        "UFGS28"
      ],
      "phase": "Installation",
      "evidenceRequired": false
    },
    {
      "id": "M02",
      "title": "Motor protection settings",
      "criteria": "Record approved starter, overload and protective-device settings; factory defaults alone are not acceptance.",
      "refs": [
        "UFGS28"
      ],
      "phase": "Test report hold",
      "evidenceRequired": true
    },
    {
      "id": "M03",
      "title": "Interlock and barrier evidence",
      "criteria": "Record applicable unit alignment, shutters and interlock inspection/test references.",
      "refs": [
        "UFGS28"
      ],
      "phase": "Installation",
      "evidenceRequired": false
    },
    {
      "id": "M04",
      "title": "Assembly electrical tests",
      "criteria": "Record specified bus/control-wiring test evidence, with sensitive electronics protected per approved OEM procedure.",
      "refs": [
        "UFGS28"
      ],
      "phase": "Specialist test hold",
      "evidenceRequired": true
    },
    {
      "id": "M05",
      "title": "Control-function evidence",
      "criteria": "Record approved permissive, stop/start, indication and associated control-test results.",
      "refs": [
        "UFGS28"
      ],
      "phase": "Specialist test hold",
      "evidenceRequired": true
    },
    {
      "id": "M06",
      "title": "Connected equipment readiness",
      "criteria": "Reference coordinated motor/load acceptance records and unresolved interface deficiencies.",
      "refs": [
        "UFGS08"
      ],
      "phase": "Test report hold",
      "evidenceRequired": true
    },
    {
      "id": "C01",
      "title": "Deficiencies and turnover disposition",
      "criteria": "Record open items, retest references and authorized project-review disposition. Checklist completion is not an energization release.",
      "refs": [
        "UFGS08"
      ],
      "phase": "Closeout",
      "evidenceRequired": true
    }
  ],
  "Other": [
    {
      "id": "G01",
      "title": "Approved basis and equipment identity",
      "criteria": "Match asset, location and ratings to the approved submittal and one-line. Record drawing revision.",
      "refs": [
        "OSHA403",
        "UFGS08"
      ],
      "phase": "Documentation",
      "evidenceRequired": true
    },
    {
      "id": "G02",
      "title": "Safe access and work controls",
      "criteria": "Verify the task\u2019s isolation, tagging and hazard-control record under BEI procedures before internal inspection.",
      "refs": [
        "OSHA417",
        "SAFETY"
      ],
      "phase": "Safety hold",
      "evidenceRequired": true
    },
    {
      "id": "G03",
      "title": "Equipment condition",
      "criteria": "No unresolved shipping damage, contamination, moisture or damaged insulation. Document any discrepancy.",
      "refs": [
        "OSHA403"
      ],
      "phase": "Installation",
      "evidenceRequired": false
    },
    {
      "id": "G04",
      "title": "Mounting and environment",
      "criteria": "Verify support, anchorage, enclosure suitability and unobstructed ventilation against approved details and OEM instructions.",
      "refs": [
        "OSHA403"
      ],
      "phase": "Installation",
      "evidenceRequired": false
    },
    {
      "id": "G05",
      "title": "Access and working space",
      "criteria": "Confirm required access, working space and guarding against the applicable project code and layout.",
      "refs": [
        "OSHA403"
      ],
      "phase": "Installation",
      "evidenceRequired": false
    },
    {
      "id": "G06",
      "title": "Wiring entries and identification",
      "criteria": "Inspect conductor identification, entry protection and specified penetration seals against approved installation details.",
      "refs": [
        "UFGS20"
      ],
      "phase": "Installation",
      "evidenceRequired": false
    },
    {
      "id": "G07",
      "title": "Grounding and bonding",
      "criteria": "Verify the installed grounding/bonding arrangement matches the approved design; do not assume a neutral bond is required.",
      "refs": [
        "UFGS20",
        "OSHA403"
      ],
      "phase": "Installation",
      "evidenceRequired": false
    },
    {
      "id": "G08",
      "title": "Connection quality and torque record",
      "criteria": "Record exact OEM torque reference, tool/calibration ID and completed termination-log reference. Do not apply generic torque values.",
      "refs": [
        "OSHA403"
      ],
      "phase": "Installation",
      "evidenceRequired": true
    },
    {
      "id": "G09",
      "title": "Equipment and circuit labels",
      "criteria": "Verify durable equipment, source and disconnect identification and project-required warning labels.",
      "refs": [
        "OSHA403"
      ],
      "phase": "Installation",
      "evidenceRequired": false
    },
    {
      "id": "G10",
      "title": "Covers and final condition",
      "criteria": "Inspect cleanliness, required barriers, filler plates and secured covers after work is complete.",
      "refs": [
        "OSHA403"
      ],
      "phase": "Installation",
      "evidenceRequired": false
    },
    {
      "id": "G11",
      "title": "Project acceptance evidence",
      "criteria": "Identify required test reports and reviewer disposition. Unperformed or failed required tests remain open; missing work is not N/A.",
      "refs": [
        "UFGS08"
      ],
      "phase": "Test report hold",
      "evidenceRequired": true
    },
    {
      "id": "O01",
      "title": "Equipment-specific procedure required",
      "criteria": "Identify asset class and approved equipment-specific checklist. This generic record cannot establish equipment-specific acceptance.",
      "refs": [
        "OSHA403"
      ],
      "phase": "Documentation",
      "evidenceRequired": true
    },
    {
      "id": "O02",
      "title": "Specialist test matrix",
      "criteria": "Reference all required tests, acceptance limits, responsible parties and witness requirements in the approved procedure.",
      "refs": [
        "UFGS08"
      ],
      "phase": "Documentation",
      "evidenceRequired": true
    },
    {
      "id": "O03",
      "title": "Supporting acceptance evidence",
      "criteria": "Record signed specialist/OEM reports and disposition against the equipment-specific procedure.",
      "refs": [
        "UFGS08"
      ],
      "phase": "Test report hold",
      "evidenceRequired": true
    },
    {
      "id": "C01",
      "title": "Deficiencies and turnover disposition",
      "criteria": "Record open items, retest references and authorized project-review disposition. Checklist completion is not an energization release.",
      "refs": [
        "UFGS08"
      ],
      "phase": "Closeout",
      "evidenceRequired": true
    }
  ]
};
export const templateMeta:Record<string,{documentId:string;scope:string;approval:string;sources:string[]}>={
  "Normal": {
    "documentId": "BEI-QC-E01",
    "scope": "Normal-power low-voltage panelboards. Match the installed panel family and project schedule.",
    "approval": "Pending BEI technical approval",
    "sources": [
      "OSHA403",
      "UFGS08",
      "OSHA417",
      "SAFETY",
      "UFGS20",
      "PANEL",
      "UFGS28"
    ]
  },
  "Emergency": {
    "documentId": "BEI-QC-E02",
    "scope": "Low-voltage emergency/standby panelboards; classification must come from the approved design.",
    "approval": "Pending BEI technical approval",
    "sources": [
      "OSHA403",
      "UFGS08",
      "OSHA417",
      "SAFETY",
      "UFGS20",
      "PANEL",
      "NFPA110",
      "UFGS28",
      "UFGSATS"
    ]
  },
  "Isolation": {
    "documentId": "BEI-QC-E03",
    "scope": "Healthcare isolated-power panel assemblies and LIM interfaces. Not a generic isolation transformer checklist.",
    "approval": "Pending BEI technical approval",
    "sources": [
      "OSHA403",
      "UFGS08",
      "OSHA417",
      "SAFETY",
      "UFGS20",
      "PANEL",
      "IP",
      "LIM",
      "NFPA99"
    ]
  },
  "Transformer": {
    "documentId": "BEI-QC-E04",
    "scope": "Low-voltage dry-type distribution transformers only. Liquid-filled/MV transformers require a separate approved template.",
    "approval": "Pending BEI technical approval",
    "sources": [
      "OSHA403",
      "UFGS08",
      "OSHA417",
      "SAFETY",
      "UFGS20",
      "PANEL",
      "TX"
    ]
  },
  "Generator": {
    "documentId": "BEI-QC-E05",
    "scope": "Stationary engine-generator installation and evidence of acceptance testing. Tailor by rating, fuel and system class.",
    "approval": "Pending BEI technical approval",
    "sources": [
      "OSHA403",
      "UFGS08",
      "OSHA417",
      "SAFETY",
      "UFGS20",
      "PANEL",
      "UFGSGEN",
      "NFPA110"
    ]
  },
  "Docking station": {
    "documentId": "BEI-QC-E06",
    "scope": "Generator quick-connect/docking equipment. Other meanings of docking station require an equipment-specific procedure.",
    "approval": "Pending BEI technical approval",
    "sources": [
      "OSHA403",
      "UFGS08",
      "OSHA417",
      "SAFETY",
      "UFGS20",
      "PANEL",
      "DOCK",
      "UFGSATS"
    ]
  },
  "Switchgear": {
    "documentId": "BEI-QC-E07",
    "scope": "Low-voltage switchgear installation and acceptance-evidence coordination. Not a medium-voltage commissioning procedure.",
    "approval": "Pending BEI technical approval",
    "sources": [
      "OSHA403",
      "UFGS08",
      "OSHA417",
      "SAFETY",
      "UFGS20",
      "PANEL",
      "UFGS28"
    ]
  },
  "Automatic transfer switch": {
    "documentId": "BEI-QC-E08",
    "scope": "Automatic transfer and applicable bypass/isolation equipment; tailor to transition type and system arrangement.",
    "approval": "Pending BEI technical approval",
    "sources": [
      "OSHA403",
      "UFGS08",
      "OSHA417",
      "SAFETY",
      "UFGS20",
      "PANEL",
      "UFGSATS"
    ]
  },
  "UPS": {
    "documentId": "BEI-QC-E09",
    "scope": "UPS installation and OEM commissioning evidence; exact-model OEM checklist remains controlling.",
    "approval": "Pending BEI technical approval",
    "sources": [
      "OSHA403",
      "UFGS08",
      "OSHA417",
      "SAFETY",
      "UFGS20",
      "PANEL",
      "UPS"
    ]
  },
  "Disconnect": {
    "documentId": "BEI-QC-E10",
    "scope": "Low-voltage disconnect switches, including applicable fuses. Not a medium-voltage switch checklist.",
    "approval": "Pending BEI technical approval",
    "sources": [
      "OSHA403",
      "UFGS08",
      "OSHA417",
      "SAFETY",
      "UFGS20",
      "PANEL",
      "UFGS28"
    ]
  },
  "Motor control center": {
    "documentId": "BEI-QC-E11",
    "scope": "Low-voltage MCC installation and control/acceptance evidence. Tailor for installed starters and drives.",
    "approval": "Pending BEI technical approval",
    "sources": [
      "OSHA403",
      "UFGS08",
      "OSHA417",
      "SAFETY",
      "UFGS20",
      "PANEL",
      "UFGS28"
    ]
  },
  "Other": {
    "documentId": "BEI-QC-E12",
    "scope": "Generic intake only. Requires a separately approved equipment-specific procedure; no equipment-specific completeness claim.",
    "approval": "Pending BEI technical approval",
    "sources": [
      "OSHA403",
      "UFGS08",
      "OSHA417",
      "SAFETY",
      "UFGS20",
      "PANEL"
    ]
  }
};
export const templates:Record<string,string[]>=Object.fromEntries(Object.entries(checklistDefinitions).map(([k,v])=>[k,v.map(i=>i.title)]));
export {projectBasisFields as basisFields} from './project-basis';
export const releaseNotice="Standards-referenced BEI checklist. Not certified, approved or endorsed by NETA, NFPA, OSHA or an OEM. Pending BEI technical review and project-specific release. Completing this record does not authorize energization.";
// Build the source register from the actual item references, so each template lists only its applicable basis.
for(const [type,items] of Object.entries(checklistDefinitions))templateMeta[type].sources=[...new Set(items.flatMap(item=>item.refs))];
// Switchboards have their own register type and field QR category.
checklistDefinitions.Switchboard=[...checklistDefinitions.Normal.slice(0,11),
 {id:'SB01',title:'Switchboard assembly and ratings',criteria:'Verify the approved assembly, bus and protective-device ratings against installed equipment and the one-line.',refs:['OSHA403','UFGS28'],phase:'Installation',evidenceRequired:false},
 {id:'SB02',title:'Shipping sections and bus connections',criteria:'Record completed OEM assembly and bus-joint inspection/torque log references for the installed switchboard.',refs:['OSHA403','UFGS28'],phase:'Installation',evidenceRequired:true},
 {id:'SB03',title:'Protective settings and study',criteria:'Record the approved protection-study reference and verified device settings; factory defaults alone are not acceptance.',refs:['UFGS28'],phase:'Test report hold',evidenceRequired:true},
 {id:'SB04',title:'Switchboard acceptance tests',criteria:'Reference required insulation, connection-resistance, breaker and ground-fault/protection test reports against project-specific acceptance limits.',refs:['UFGS08','UFGS28'],phase:'Specialist test hold',evidenceRequired:true},
 {id:'SB05',title:'System controls and interlocks',criteria:'Record applicable control, metering, source interlock and functional-test evidence under the approved procedure.',refs:['UFGS08'],phase:'Specialist test hold',evidenceRequired:true},
 checklistDefinitions.Normal[checklistDefinitions.Normal.length-1]];
templates.Switchboard=checklistDefinitions.Switchboard.map(i=>i.title);
templateMeta.Switchboard={documentId:'BEI-QC-E13',scope:'Low-voltage switchboards. Match the installed assembly and approved project test scope; not a medium-voltage switchgear procedure.',approval:'Pending BEI technical approval',sources:[...new Set(checklistDefinitions.Switchboard.flatMap(i=>i.refs))]};

export const feederTypes=["ATS emergency input", "ATS normal input", "Distribution feed", "Equipment feed", "Fire pump emergency feed", "Fire pump normal feed", "Generator output", "Isolated power panel feed", "Load bank feed", "Panel / distribution feed", "Surge protection feed", "Transformer primary", "Transformer secondary", "UPS bypass / transformer primary", "UPS input feeder", "UPS maintenance bypass feed", "UPS output / transformer primary", "Utility primary"];
export const branchTypes=["Lighting", "Receptacle", "Dedicated equipment", "Motor", "Isolated power", "Other branch circuit"];
// Circuit records share storage and direct QR routing with equipment, but have their own procedures.
const circuitSpecific:Record<string,string>={
 'ATS normal input':'Verify the normal-source terminals and source identification against the approved ATS one-line. Reference normal-source sensing, transfer and interlock tests performed under the approved system procedure.',
 'ATS emergency input':'Verify the emergency-source terminals and source identification. Reference emergency-source start, transfer, retransfer and interlock tests under the approved system procedure.',
 'Transformer primary':'Verify primary-side voltage, connections, protection and grounding against the transformer nameplate and approved design; identify possible backfeed before testing.',
 'Transformer secondary':'Verify secondary connections, neutral and bonding arrangement, phase identification and protective-device arrangement against the approved design.',
 'Utility primary':'Specialist hold: confirm cable voltage class, shielding, stress control, grounding and utility interface. Reference the approved medium-voltage cable test method, qualified test report and acceptance criteria. Do not substitute a low-voltage insulation test.',
 'Fire pump normal feed':'Verify the normal fire-pump supply route, identification and protective arrangement against the approved fire-pump design; reference the coordinated controller and pump acceptance procedure.',
 'Fire pump emergency feed':'Verify the alternate fire-pump supply and transfer arrangement against the approved design; reference coordinated controller, generator and pump acceptance testing.',
 'Generator output':'Verify generator output connections, neutral/grounding scheme and protection settings against the approved design; reference generator load and source-interlock test reports.',
 'Isolated power panel feed':'Verify supply and grounding arrangements against the approved isolated-power system design and OEM instructions; reference specialist system testing, including applicable monitoring functions.',
 'Load bank feed':'Verify temporary/permanent connections, ratings, interlocks and the approved load-bank connection and test plan before connection or load application.',
 'Surge protection feed':'Verify connection point, conductor routing, protection, grounding and lead arrangement against the approved SPD submittal and OEM instructions; isolate sensitive components under the approved test procedure.',
 'UPS input feeder':'Verify rectifier/input source terminals, ratings and protection against the approved UPS diagram; reference input-source and system functional tests.',
 'UPS maintenance bypass feed':'Verify maintenance-bypass source, phase relationship and approved isolation/interlock sequence; reference the controlled bypass functional-test record.',
 'UPS bypass / transformer primary':'Verify the bypass-to-transformer-primary path and source identity against the approved diagram; reference transformer and bypass interlock test records.',
 'UPS output / transformer primary':'Verify the UPS-output-to-transformer-primary path and possible alternate sources; reference coordinated UPS, transformer and output functional-test records.',
 'Lighting':'Verify lighting circuit identification, switching/control zones and applicable emergency lighting function against approved schedules and functional-test records.',
 'Receptacle':'Verify device identification, polarity, grounding and applicable GFCI/AFCI protection through the approved device test procedure and recorded results.',
 'Dedicated equipment':'Verify the served load nameplate, dedicated-circuit identification, disconnect and protective arrangement against approved schedules and OEM instructions.',
 'Motor':'Verify motor/load identification, disconnect, protection/overload settings and grounding; reference authorized rotation and functional-test evidence under the approved procedure.',
 'Isolated power':'Verify isolated-power branch identification, conductor arrangement and approved grounding scheme; reference the OEM and project-specific isolated-power tests.',
 'Other branch circuit':'Record the approved load-specific procedure and acceptance criteria before testing. Document any checks beyond this baseline in the referenced procedure.',
 'Primary switchgear':'Specialist hold: verify voltage class, assembly ratings, cable terminations, grounding and approved protection study. Reference the project medium-voltage apparatus and cable test reports; this baseline does not replace the approved specialist procedure.',
 'Paralleling switchgear':'Specialist hold: verify approved paralleling controls, protection settings and neutral/grounding arrangement. Reference coordinated synchronization, source interlock, protection and load-test records under the approved system procedure.'
};
for(const [index,type] of [...feederTypes.map(t=>'Feeder: '+t),...branchTypes.map(t=>'Branch circuit: '+t),'Primary switchgear','Paralleling switchgear'].entries()){
 const variant=type.replace(/^(Feeder|Branch circuit): /,'');
 const items:CheckItem[]=[
  {id:'C01',title:'Approved circuit and drawing basis',criteria:'Match the record ID, feed/circuit type, source, destination and source circuit to the approved one-line and schedules. Resolve drawing-review conflicts before accepting the installation.',refs:['OSHA403','UFGS20'],phase:'Pre-installation',evidenceRequired:true},
  {id:'C02',title:'Isolation and test safety',criteria:'Reference the approved isolation and test plan, all possible sources/backfeeds, and required lockout/tagging and absence-of-voltage verification by qualified personnel before exposure or testing.',refs:['OSHA417','SAFETY'],phase:'Safety hold',evidenceRequired:true},
  {id:'C03',title:'Routing, conductors and raceway',criteria:'Verify installed route, support, physical protection, conductor identification, material, size, insulation/voltage class and parallel sets against the approved design. Record unresolved sizing or location notes.',refs:['OSHA403','UFGS20'],phase:'Installation',evidenceRequired:false},
  {id:'C04',title:'Endpoint labels and circuit identification',criteria:'Verify permanent source/destination and circuit labels at both ends against the approved schedules. A feeder or branch QR identifies this circuit separately from the connected equipment.',refs:['UFGS20'],phase:'Installation',evidenceRequired:false},
  {id:'C05',title:'Terminations and torque record',criteria:'Verify lug/conductor compatibility, preparation and termination arrangement under OEM instructions. Reference calibrated-tool and completed torque records using specified values; do not invent torque settings.',refs:['OSHA403','UFGS20'],phase:'Installation',evidenceRequired:true},
  {id:'C06',title:variant+' procedure',criteria:circuitSpecific[variant]||'Verify this '+variant.toLowerCase()+' source/destination, ratings, protection, bonding and installation against its approved design and equipment instructions. Reference the load-specific test procedure and applicable functional-test record.',refs:['OSHA403','UFGS20','UFGS08'],phase:'Type-specific review',evidenceRequired:true},
  {id:'C07',title:'Continuity, grounding and insulation test record',criteria:'Reference required conductor continuity, grounding and insulation test reports, test boundaries and disconnected sensitive equipment. Use project/OEM-approved methods, test levels, duration and acceptance limits appropriate to the circuit voltage class; record measured results and disposition.',refs:['UFGS08','UFGS20'],phase:'Specialist test hold',evidenceRequired:true},
  {id:'C08',title:'Phase, polarity and functional test record',criteria:'Reference applicable phase identification/sequence, polarity and authorized functional-test evidence under the approved procedure. Explain any N/A and resolve failures before acceptance.',refs:['UFGS08','UFGS20'],phase:'Specialist test hold',evidenceRequired:true},
  {id:'C09',title:'Drawing-review and deficiency closeout',criteria:'Record as-built changes, remaining discrepancies and referenced corrective actions. Confirm project-specific acceptance and release with the responsible project team; completing this record does not authorize energization.',refs:['UFGS08','OSHA403'],phase:'Closeout',evidenceRequired:true}
 ];
 checklistDefinitions[type]=items;templates[type]=items.map(i=>i.title);templateMeta[type]={documentId:'BEI-QC-C'+String(index+1).padStart(2,'0'),scope:type+' installation and referenced test records. Project-approved specialist procedures and acceptance criteria remain required.',approval:'Pending BEI technical approval',sources:[...new Set(items.flatMap(i=>i.refs))]};
}
