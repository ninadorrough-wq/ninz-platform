(function () {
  "use strict";

  // Review-only records share one evidence/section shape. This never sets a public URL.
  function stagedState(state, code, slug, sources, sections, unresolved, reviewDate = '2026-10-13') {
    const official_sources = Object.entries(sources).map(([key, [authority, title, url, note = '', method = 'direct', link = 'reachable', checked = '2026-10-13']]) => ({
      source_id: `${code}-${key}`, authority, title, url, last_checked: checked,
      evidence_method: method, evidence_note: note, link_status: link
    }));
    const record = {
      state, state_code: code, slug, publication_status: 'coming_soon', public_url: '',
      staging_status: 'review_draft_prepared', ein_module: 'ein', official_sources,
      last_verified: reviewDate, next_scheduled_review: '2027-01-13',
      verification_status: 'research_required',
      verification_scope: 'Only individually sourced claims are reviewed; unresolved items prevent activation.',
      unresolved_items: [...unresolved, 'Complete desktop/mobile browser, keyboard and visual accessibility review before activation.'],
      local_requirements_note: 'Local licenses, zoning and permits depend on the location and activity; verify with the relevant local authority.'
    };
    for (const [field, [key, claim, status = 'VERIFIED', additionalSources = []]] of Object.entries(sections)) {
      const source = official_sources.find(item => item.source_id === `${code}-${key}`);
      if (!source) throw new Error(`Missing ${code}-${key}`);
      record[field] = {
        name: source.title, url: source.url, source_id: source.source_id,
        requirements: [{ text: claim, source_ids: [source.source_id, ...additionalSources.map(id => `${code}-${id}`)], status }]
      };
    }
    record.licenses_permits.statewide_general_license = null;
    record.licenses_permits.statewide_general_license_status = 'unresolved/research-required';
    return record;
  }

  window.NINZ_BUSINESS_REGISTRATION = {
    version: "1.0",
    public_name: "NINZ Business Registration Navigator",
    verification_interval_days: 90,
    last_verified: "2026-08-28",
    next_scheduled_review: "2026-11-28",
    verification_status: "current",
    federal_modules: {
      ein: {
        "name": "IRS Employer Identification Number (EIN)",
        "authority": "Internal Revenue Service",
        "guidance_url": "https://www.irs.gov/businesses/employer-identification-number",
        "application_url": "https://www.irs.gov/businesses/small-businesses-self-employed/get-an-employer-identification-number",
        "last_checked": "2026-10-04",
        "verification_status": "VERIFIED",
        "paragraphs": [
          "Use current IRS guidance to decide whether your business needs an EIN and which application method is available. An EIN is a federal identifier, separate from state formation, licensing and state tax accounts.",
          "The IRS issues EINs free. If forming a legal entity, complete the state formation before applying, as instructed by the IRS. Use the IRS eligibility and responsible-party instructions directly."
        ],
        "official_sources": [
          {
            "source_id": "IRS-EIN-001",
            "authority": "Internal Revenue Service",
            "title": "Employer Identification Number",
            "url": "https://www.irs.gov/businesses/employer-identification-number",
            "last_checked": "2026-10-04",
            "evidence_method": "direct",
            "link_status": "reachable"
          },
          {
            "source_id": "IRS-EIN-002",
            "authority": "Internal Revenue Service",
            "title": "Get an Employer Identification Number",
            "url": "https://www.irs.gov/businesses/small-businesses-self-employed/get-an-employer-identification-number",
            "last_checked": "2026-10-04",
            "evidence_method": "direct",
            "link_status": "reachable"
          }
        ],
        "note": "Federal EIN guidance is maintained once. State sequencing instructions do not redefine federal eligibility."
      }
    },
    states: [
      { state: "Alabama", state_code: "AL", slug: "alabama", publication_status: "coming_soon", public_url: "" },
      { state: "Alaska", state_code: "AK", slug: "alaska", publication_status: "coming_soon", public_url: "" },
      { state: "Arizona", state_code: "AZ", slug: "arizona", publication_status: "coming_soon", public_url: "" },
      {
        "state": "Arkansas",
        "state_code": "AR",
        "slug": "arkansas",
        "publication_status": "coming_soon",
        "public_url": "",
        "staging_status": "review_draft_prepared",
        "ein_module": "ein",
        "official_sources": [
          {
            "source_id": "AR-SOS-001",
            "authority": "Arkansas Secretary of State",
            "title": "For New Businesses",
            "url": "https://www.sos.arkansas.gov/business-commercial-services-bcs/for-new-business/",
            "last_checked": "2026-10-04",
            "evidence_method": "direct",
            "evidence_note": "",
            "link_status": "reachable"
          },
          {
            "source_id": "AR-SOS-002",
            "authority": "Arkansas Secretary of State",
            "title": "Business Services FAQ",
            "url": "https://www.sos.arkansas.gov/business-commercial-services-bcs/frequently-asked-questions-faqs/business-services-faq",
            "last_checked": "2026-10-04",
            "evidence_method": "direct",
            "evidence_note": "",
            "link_status": "reachable"
          },
          {
            "source_id": "AR-SOS-003",
            "authority": "Arkansas Secretary of State",
            "title": "Franchise Tax / Annual Report Forms",
            "url": "https://www.sos.arkansas.gov/business-commercial-services-bcs/franchise-tax-report-forms/",
            "last_checked": "2026-10-04",
            "evidence_method": "direct",
            "evidence_note": "",
            "link_status": "reachable"
          },
          {
            "source_id": "AR-SOS-004",
            "authority": "Arkansas Secretary of State",
            "title": "Partnership Annual Reports",
            "url": "https://www.sos.arkansas.gov/business-commercial-services-bcs/franchise-tax/",
            "last_checked": "2026-10-04",
            "evidence_method": "direct",
            "evidence_note": "",
            "link_status": "reachable"
          },
          {
            "source_id": "AR-SOS-005",
            "authority": "Arkansas Secretary of State",
            "title": "Nonprofit / Charitable Entities",
            "url": "https://www.sos.arkansas.gov/business-commercial-services-bcs/nonprofit-charitable-entities/",
            "last_checked": "2026-10-04",
            "evidence_method": "direct",
            "evidence_note": "",
            "link_status": "reachable"
          },
          {
            "source_id": "AR-DFA-001",
            "authority": "Arkansas Department of Finance and Administration",
            "title": "Business Online Services",
            "url": "https://www.dfa.arkansas.gov/online-services/businesses/",
            "last_checked": "2026-10-04",
            "evidence_method": "direct",
            "evidence_note": "",
            "link_status": "reachable"
          },
          {
            "source_id": "AR-DWS-001",
            "authority": "Arkansas Division of Workforce Services",
            "title": "UI Employer Services",
            "url": "https://dws.arkansas.gov/workforce-services/unemployment/employer-ui-information/",
            "last_checked": "2026-10-04",
            "evidence_method": "direct",
            "evidence_note": "",
            "link_status": "reachable"
          },
          {
            "source_id": "AR-DWS-002",
            "authority": "Arkansas Division of Workforce Services",
            "title": "Employer UI Contributions",
            "url": "https://dws.arkansas.gov/workforce-services/unemployment/employer-ui-information/employer-ui-contributions/",
            "last_checked": "2026-10-04",
            "evidence_method": "direct",
            "evidence_note": "",
            "link_status": "reachable"
          },
          {
            "source_id": "AR-WCC-001",
            "authority": "Arkansas Workers Compensation Commission",
            "title": "Basic Facts",
            "url": "https://labor.arkansas.gov/workers-comp/awcc-about-us/basic-facts/",
            "last_checked": "2026-10-04",
            "evidence_method": "direct",
            "evidence_note": "",
            "link_status": "reachable"
          },
          {
            "source_id": "AR-WCC-004",
            "authority": "Arkansas Workers Compensation Commission",
            "title": "Application for Certificate of Non-Coverage (Form A, revised January 2024)",
            "url": "https://labor.arkansas.gov/wp-content/uploads/forma_with_aff.pdf",
            "last_checked": "2026-10-15",
            "evidence_method": "direct",
            "evidence_note": "Form A states building/repair and contractor/subcontractor thresholds, counting examples and limits of the non-coverage procedure; not an exhaustive exclusion list.",
            "link_status": "reachable"
          },
          {
            "source_id": "AR-SOS-006",
            "authority": "Arkansas Secretary of State",
            "title": "2026 LLC Franchise Tax Report",
            "url": "https://www.sos.arkansas.gov/uploads/bcs/LLC1_FT_2026.pdf",
            "last_checked": "2026-10-04",
            "evidence_method": "direct",
            "evidence_note": "Current 2026 form downloaded and text reviewed.",
            "link_status": "reachable"
          },
          {
            "source_id": "AR-SOS-007",
            "authority": "Arkansas Secretary of State",
            "title": "2026 Corporation Franchise Tax Report",
            "url": "https://www.sos.arkansas.gov/uploads/bcs/Corp1_FT_2026.pdf",
            "last_checked": "2026-10-04",
            "evidence_method": "direct",
            "evidence_note": "Current 2026 form downloaded and text reviewed.",
            "link_status": "reachable"
          },
          {
            "source_id": "AR-SOS-008",
            "authority": "Arkansas Secretary of State",
            "title": "2026 Limited Partnership Annual Report",
            "url": "https://www.sos.arkansas.gov/uploads/bcs/LP_AR_2026_1.pdf",
            "last_checked": "2026-10-04",
            "evidence_method": "direct",
            "evidence_note": "Current 2026 form downloaded and text reviewed.",
            "link_status": "reachable"
          },
          {
            "source_id": "AR-SOS-009",
            "authority": "Arkansas Secretary of State",
            "title": "2026 LLP Annual Report",
            "url": "https://www.sos.arkansas.gov/uploads/bcs/LLP_Annual-Report-2026.pdf",
            "last_checked": "2026-10-04",
            "evidence_method": "direct",
            "evidence_note": "Current 2026 form downloaded and text reviewed.",
            "link_status": "reachable"
          },
          {
            "source_id": "AR-SOS-010",
            "authority": "Arkansas Secretary of State",
            "title": "2026 LLLP Annual Report",
            "url": "https://www.sos.arkansas.gov/uploads/bcs/LLLP_AR_2026.pdf",
            "last_checked": "2026-10-04",
            "evidence_method": "direct",
            "evidence_note": "Current 2026 form downloaded and text reviewed.",
            "link_status": "reachable"
          },
          {
            "source_id": "AR-SOS-011",
            "authority": "Arkansas Secretary of State",
            "title": "Fictitious Name Application DN-18/F-18 (revised January 2025)",
            "url": "https://www.sos.arkansas.gov/uploads/bcs/DN-18_2.pdf",
            "last_checked": "2026-10-13",
            "evidence_method": "direct",
            "evidence_note": "Official form lists LLC and other entity types, paper fee, and county-copy instruction; online fee is on the SOS LLC forms page.",
            "link_status": "reachable"
          }
        ],
        "last_verified": "2026-10-15",
        "next_scheduled_review": "2027-01-13",
        "verification_status": "research_required",
        "verification_scope": "Supported claims reviewed individually; unresolved items and blocked link checks prevent activation.",
        "unresolved_items": [
          "Verify the statewide general-business-license conclusion explicitly from a current official government source; do not infer it from the licensing directory.",
          "Verify workers-compensation statutory exclusions and important contractor/owner exceptions from current official law or Commission guidance.",
          "LLC fictitious-name form and county-copy instruction are verified; confirm the separate county circuit-clerk treatment for unincorporated businesses and other entity-specific exceptions.",
          "Complete desktop/mobile browser, keyboard and visual accessibility review before activation; the local browser runtime is unavailable in this session."
        ],
        "filing_authority": {
          "name": "Business Services FAQ",
          "url": "https://www.sos.arkansas.gov/business-commercial-services-bcs/frequently-asked-questions-faqs/business-services-faq",
          "source_id": "AR-SOS-002",
          "requirements": [
            {
              "text": "SOS handles Arkansas corporation, LLC and specified partnership filings. Foreign entities transacting business may need authorization; statutory exclusions for activities that do not constitute transacting business must be checked.",
              "source_ids": [
                "AR-SOS-002"
              ],
              "status": "VERIFIED"
            }
          ]
        },
        "official_business_portal": {
          "name": "For New Businesses",
          "url": "https://www.sos.arkansas.gov/business-commercial-services-bcs/for-new-business/",
          "source_id": "AR-SOS-001",
          "requirements": [
            {
              "text": "The SOS new-business page provides official business search and entity-filing starting points.",
              "source_ids": [
                "AR-SOS-001"
              ],
              "status": "VERIFIED"
            }
          ]
        },
        "name_search": {
          "name": "For New Businesses",
          "url": "https://www.sos.arkansas.gov/business-commercial-services-bcs/for-new-business/",
          "source_id": "AR-SOS-001",
          "requirements": [
            {
              "text": "Use the SOS Business Entity Search linked from the new-business page before filing. Review current naming and reservation instructions for your entity.",
              "source_ids": [
                "AR-SOS-001"
              ],
              "status": "VERIFIED"
            }
          ]
        },
        "state_registration": {
          "name": "Business Services FAQ",
          "url": "https://www.sos.arkansas.gov/business-commercial-services-bcs/frequently-asked-questions-faqs/business-services-faq",
          "source_id": "AR-SOS-002",
          "requirements": [
            {
              "text": "Not every business requires incorporation. Select the correct entity formation or foreign-qualification filing rather than treating every business as a corporation.",
              "source_ids": [
                "AR-SOS-002"
              ],
              "status": "VERIFIED"
            }
          ]
        },
        "tax_authority": {
          "name": "Business Online Services",
          "url": "https://www.dfa.arkansas.gov/online-services/businesses/",
          "source_id": "AR-DFA-001",
          "requirements": [
            {
              "text": "DFA administers Arkansas business-tax services, including sales/use, withholding and income-tax accounts when applicable.",
              "source_ids": [
                "AR-DFA-001"
              ],
              "status": "VERIFIED"
            }
          ]
        },
        "tax_registration": {
          "name": "Business Online Services",
          "url": "https://www.dfa.arkansas.gov/online-services/businesses/",
          "source_id": "AR-DFA-001",
          "requirements": [
            {
              "text": "Use Register for a Tax Account through Arkansas Taxpayer Access Point (ATAP). Select the tax accounts required for your activity and employment; an ATAP login alone does not establish the correct tax registration.",
              "source_ids": [
                "AR-DFA-001"
              ],
              "status": "VERIFIED"
            }
          ]
        },
        "licenses_permits": {
          "name": "Business Services FAQ",
          "url": "https://www.sos.arkansas.gov/business-commercial-services-bcs/frequently-asked-questions-faqs/business-services-faq",
          "source_id": "AR-SOS-002",
          "requirements": [
            {
              "text": "Check state licensing boards for your activity and the city or county for local business licenses and permits. Formation and tax registration do not establish that all operating approvals are complete.",
              "source_ids": [
                "AR-SOS-002"
              ],
              "status": "VERIFIED"
            }
          ],
          "statewide_general_license": null,
          "statewide_general_license_status": "unresolved/research-required"
        },
        "local_requirements_note": "Ask each city or county where the business operates about business licensing, zoning, occupancy, home-business and activity-specific permits. Check the responsible state licensing agency as well.",
        "employer_registration": {
          "name": "UI Employer Services",
          "url": "https://dws.arkansas.gov/workforce-services/unemployment/employer-ui-information/",
          "source_id": "AR-DWS-001",
          "requirements": [
            {
              "text": "Use the UI Employer Services account and registration resources. Review new-hire reporting and other employer obligations through the responsible agencies; withholding tax is separately administered by DFA.",
              "source_ids": [
                "AR-DWS-001"
              ],
              "status": "VERIFIED"
            }
          ]
        },
        "unemployment_insurance": {
          "name": "Employer UI Contributions",
          "url": "https://dws.arkansas.gov/workforce-services/unemployment/employer-ui-information/employer-ui-contributions/",
          "source_id": "AR-DWS-002",
          "requirements": [
            {
              "text": "The general employer definition includes having at least one individual employed for part of ten or more days in a calendar year; the days need not be consecutive. Do not substitute another state's 20-week test.",
              "source_ids": [
                "AR-DWS-002"
              ],
              "status": "VERIFIED"
            },
            {
              "text": "Domestic service has a $1,000 quarterly cash-payment threshold; agricultural coverage depends on $20,000 in a quarter or ten workers in twenty weeks. Family services in sole proprietorships, churches and other listed services may be exempt. Verify the category before registering.",
              "source_ids": [
                "AR-DWS-002"
              ],
              "status": "VERIFIED"
            }
          ]
        },
        "workers_compensation": {
          "name": "Basic Facts",
          "url": "https://labor.arkansas.gov/workers-comp/awcc-about-us/basic-facts/",
          "source_id": "AR-WCC-001",
          "requirements": [
            {
              "text": "Most employers with three or more employees must have workers compensation coverage. The Commission expressly warns that exceptions can require coverage with fewer than three; do not presume a small employer is exempt.",
              "source_ids": [
                "AR-WCC-001"
              ],
              "status": "VERIFIED"
            },
            {
              "text": "Coverage uses an insurance policy or approved self-insurance. Confirm exemptions, owner treatment and contractor/subcontractor obligations directly with the Commission before relying on an exception.",
              "source_ids": [
                "AR-WCC-001"
              ],
              "status": "VERIFIED"
            },
            {
              "text": "The Commission Form A identifies lower coverage thresholds for building or building-repair work and contractors/subcontractors. Owner or contractor exclusions require the applicable Commission process; do not assume a small workforce is exempt.",
              "source_ids": [
                "AR-WCC-001",
                "AR-WCC-004"
              ],
              "status": "VERIFIED"
            }
          ]
        },
        "ongoing_reporting": {
          "name": "Franchise Tax / Annual Report Forms",
          "url": "https://www.sos.arkansas.gov/business-commercial-services-bcs/franchise-tax-report-forms/",
          "source_id": "AR-SOS-003",
          "requirements": [
            {
              "text": "Corporations, LLCs and other covered entities use the annual franchise-tax framework. Entity forms and amounts differ; this must not be presented as the same filing for all structures.",
              "source_ids": [
                "AR-SOS-003"
              ],
              "status": "VERIFIED"
            },
            {
              "text": "The current 2026 LP, LLP and LLLP annual-report forms specify August 1. Nonprofit corporations also file an annual report by August 1, separate from franchise-tax reporting.",
              "source_ids": [
                "AR-SOS-005",
                "AR-SOS-008",
                "AR-SOS-009",
                "AR-SOS-010"
              ],
              "status": "VERIFIED"
            },
            {
              "text": "The current 2026 corporation and LLC franchise-tax reports are due on or before May 1. The LLC form specifies $150; corporation calculations vary by entity. Calendar the applicable entity filing and recheck the new form each report year.",
              "source_ids": [
                "AR-SOS-006",
                "AR-SOS-007"
              ],
              "status": "VERIFIED"
            }
          ]
        },
        "registered_agent": {
          "name": "Business Services FAQ",
          "url": "https://www.sos.arkansas.gov/business-commercial-services-bcs/frequently-asked-questions-faqs/business-services-faq",
          "source_id": "AR-SOS-002",
          "requirements": [
            {
              "text": "For corporations, the registered agent must be located at a street address in Arkansas; a PO box or mail drop is not the registered-agent address. Review the corresponding instructions for other entity types.",
              "source_ids": [
                "AR-SOS-002"
              ],
              "status": "VERIFIED"
            }
          ]
        },
        "trade_name": {
          "name": "For New Businesses",
          "url": "https://www.sos.arkansas.gov/business-commercial-services-bcs/for-new-business/",
          "source_id": "AR-SOS-001",
          "requirements": [
            {
              "text": "Use SOS instructions to locate fictitious-name forms for the applicable entity. Businesses not required to file with SOS may have county circuit-clerk filings.",
              "source_ids": [
                "AR-SOS-001",
                "AR-SOS-002"
              ],
              "status": "VERIFIED"
            },
            {
              "text": "The SOS FAQ states that a corporation using a fictitious name must first file with SOS. A domestic corporation must also file with the county clerk where its registered office is located, except when that office is in Pulaski County. Do not extend this corporation rule to other entity types without their instructions.",
              "source_ids": [
                "AR-SOS-002"
              ],
              "status": "VERIFIED"
            },
            {
              "text": "The SOS DN-18/F-18 form includes LLCs ($25 form fee). A returned copy must be filed with the county clerk where the entity's registered office is located, except when that office is in Pulaski County. Unincorporated-business treatment remains separate.",
              "source_ids": [
                "AR-SOS-011"
              ],
              "status": "VERIFIED"
            }
          ]
        }
      },
      { state: "California", state_code: "CA", slug: "california", publication_status: "coming_soon", public_url: "" },
      {
        "state": "Colorado",
        "state_code": "CO",
        "slug": "colorado",
        "publication_status": "coming_soon",
        "public_url": "",
        "staging_status": "review_draft_prepared",
        "ein_module": "ein",
        "official_sources": [
          {
            "source_id": "CO-SOS-001",
            "authority": "Colorado Secretary of State",
            "title": "Business Forms List",
            "url": "https://www.coloradosos.gov/pubs/business/forms_main.html",
            "last_checked": "2026-10-04",
            "evidence_method": "direct",
            "evidence_note": "",
            "link_status": "reachable"
          },
          {
            "source_id": "CO-SOS-002",
            "authority": "Colorado Secretary of State",
            "title": "Names FAQs",
            "url": "https://www.coloradosos.gov/pubs/business/FAQs/entityNames.html",
            "last_checked": "2026-10-04",
            "evidence_method": "direct",
            "evidence_note": "",
            "link_status": "reachable"
          },
          {
            "source_id": "CO-SOS-003",
            "authority": "Colorado Secretary of State",
            "title": "Periodic Reports FAQs",
            "url": "https://www.sos.state.co.us/pubs/business/FAQs/reports.html",
            "last_checked": "2026-10-04",
            "evidence_method": "direct",
            "evidence_note": "",
            "link_status": "reachable"
          },
          {
            "source_id": "CO-SOS-004",
            "authority": "Colorado Secretary of State",
            "title": "Registered Agent FAQs",
            "url": "https://www.coloradosos.gov/pubs/business/FAQs/regAgent.html",
            "last_checked": "2026-10-04",
            "evidence_method": "direct",
            "evidence_note": "",
            "link_status": "reachable"
          },
          {
            "source_id": "CO-DOR-001",
            "authority": "Colorado Department of Revenue",
            "title": "Sales Tax License",
            "url": "https://tax.colorado.gov/sales-tax-license",
            "last_checked": "2026-10-04",
            "evidence_method": "unresolved",
            "evidence_note": "Direct retrieval blocked. Current production content must be checked; development mirrors were excluded as authority.",
            "link_status": "access_blocked"
          },
          {
            "source_id": "CO-DOR-002",
            "authority": "Colorado Department of Revenue",
            "title": "Sales Tax Guide",
            "url": "https://tax.colorado.gov/sales-tax-guide",
            "last_checked": "2026-10-04",
            "evidence_method": "unresolved",
            "evidence_note": "Production page requires direct current review; development mirror excluded.",
            "link_status": "access_blocked"
          },
          {
            "source_id": "CO-DOR-003",
            "authority": "Colorado Department of Revenue",
            "title": "CR 0100 Business Registration",
            "url": "https://tax.colorado.gov/CR0100",
            "last_checked": "2026-10-13",
            "evidence_method": "direct",
            "evidence_note": "Sales and withholding account application; determine applicable taxes.",
            "link_status": "reachable"
          },
          {
            "source_id": "CO-DOR-004",
            "authority": "Colorado Department of Revenue",
            "title": "How to Apply for a Colorado Sales Tax License",
            "url": "https://tax.colorado.gov/how-to-apply-for-a-colorado-sales-tax-license",
            "last_checked": "2026-10-13",
            "evidence_method": "direct",
            "evidence_note": "State license covers state-administered taxes; home-rule requirements are separate.",
            "link_status": "reachable"
          },
          {
            "source_id": "CO-DOR-005",
            "authority": "Colorado Department of Revenue",
            "title": "Getting Your Business Started with Colorado Taxes",
            "url": "https://tax.colorado.gov/new-businesses",
            "last_checked": "2026-10-15",
            "evidence_method": "official_search_index",
            "evidence_note": "Current agency guidance identifies MyBizColorado sales and wage-withholding applications, connection to UI and separate out-of-state paths.",
            "link_status": "reachable"
          },
          {
            "source_id": "CO-CHILD-001",
            "authority": "Colorado Child Support Services",
            "title": "New Hire Reporting",
            "url": "https://childsupport.colorado.gov/new-hire-reporting",
            "last_checked": "2026-10-13",
            "evidence_method": "direct",
            "evidence_note": "Twenty-calendar-day reporting guidance; interactive submission requires manual review.",
            "link_status": "reachable"
          },
          {
            "source_id": "CO-PORTAL-001",
            "authority": "State of Colorado",
            "title": "MyBizColorado",
            "url": "https://mybiz.colorado.gov/",
            "last_checked": "2026-10-04",
            "evidence_method": "direct",
            "evidence_note": "",
            "link_status": "manual_review_required"
          },
          {
            "source_id": "CO-DORA-001",
            "authority": "Colorado Department of Regulatory Agencies",
            "title": "Division of Professions and Occupations",
            "url": "https://dpo.colorado.gov/",
            "last_checked": "2026-10-15",
            "evidence_method": "official_search_index",
            "evidence_note": "Current official DPO page provides license application and lookup; profession and locality remain business-specific.",
            "link_status": "access_blocked"
          },
          {
            "source_id": "CO-CDLE-001",
            "authority": "Colorado Department of Labor and Employment",
            "title": "Starting a Business",
            "url": "https://cdle.colorado.gov/employers/starting-a-business",
            "last_checked": "2026-10-15",
            "evidence_method": "official_search_index",
            "evidence_note": "Current official CDLE startup page identifies MyBizColorado for a UI account; direct retrieval remains blocked.",
            "link_status": "access_blocked"
          },
          {
            "source_id": "CO-CDLE-003",
            "authority": "Colorado Department of Labor and Employment",
            "title": "Employer Liability Requirements",
            "url": "https://cdle.colorado.gov/ui/employers/requirements/employer-liability-requirements",
            "last_checked": "2026-10-15",
            "evidence_method": "official_search_index",
            "evidence_note": "Current official page separates employer liability categories; this guide makes no numerical category-specific assertion.",
            "link_status": "access_blocked"
          },
          {
            "source_id": "CO-DWC-001",
            "authority": "Colorado Department of Labor and Employment",
            "title": "Workers Compensation Insurance Requirements",
            "url": "https://cdle.colorado.gov/dwc/employers/insurance-coverage",
            "last_checked": "2026-10-15",
            "evidence_method": "official_search_index",
            "evidence_note": "Current official CDLE coverage page states coverage is required for Colorado employers with limited exceptions; direct retrieval remains blocked and exceptions are fact-specific.",
            "link_status": "access_blocked"
          },
          {
            "source_id": "CO-DWC-002",
            "authority": "Colorado Department of Labor and Employment",
            "title": "Workers Compensation Coverage Rejection Search",
            "url": "https://wc1.cdle.state.co.us/wccompliance/",
            "last_checked": "2026-10-04",
            "evidence_method": "official_search_index",
            "evidence_note": "Official indexed coverage-rejection categories reviewed.",
            "link_status": "reachable"
          },
          {
            "source_id": "CO-FAMLI-001",
            "authority": "Colorado Department of Labor and Employment",
            "title": "FAMLI Business Brief \u2014 January 2026",
            "url": "https://content.govdelivery.com/accounts/CODLE/bulletins/4044121",
            "last_checked": "2026-10-04",
            "evidence_method": "official_search_index",
            "evidence_note": "Official CDLE-issued bulletin hosted on its government communications service; not a third-party interpretation. Registration applicability and exceptions still require current agency guidance.",
            "link_status": "reachable"
          }
        ],
        "last_verified": "2026-10-15",
        "next_scheduled_review": "2027-01-13",
        "verification_status": "research_required",
        "verification_scope": "Supported claims reviewed individually; unresolved items and blocked link checks prevent activation.",
        "unresolved_items": [
          "Verify the statewide general-business-license conclusion explicitly from a current official government source; do not infer it from the licensing directory.",
          "Confirm business-specific tax account selections and any home-rule local-tax registration in the interactive filing flows.",
          "Directly verify CDLE UI registration, liability thresholds, workers compensation exclusions and the one-employee rule.",
          "Verify FAMLI registration applicability and interactive new-hire submission for the employer category.",
          "Verify the DORA licensing destination and the current MyBizColorado agency registration paths.",
          "Complete desktop/mobile browser, keyboard and visual accessibility review before activation; the local browser runtime is unavailable in this session."
        ],
        "filing_authority": {
          "name": "Business Forms List",
          "url": "https://www.coloradosos.gov/pubs/business/forms_main.html",
          "source_id": "CO-SOS-001",
          "requirements": [
            {
              "text": "Colorado SOS provides formation filings for LLCs, corporations and other covered entities, plus forms for foreign authority.",
              "source_ids": [
                "CO-SOS-001"
              ],
              "status": "VERIFIED"
            }
          ]
        },
        "official_business_portal": {
          "name": "MyBizColorado",
          "url": "https://mybiz.colorado.gov/",
          "source_id": "CO-PORTAL-001",
          "requirements": [
            {
              "text": "MyBizColorado is Colorado's official business filing portal. State guidance identifies sales-tax and withholding applications and a UI account starting point; select the registrations applicable to the business.",
              "source_ids": [
                "CO-PORTAL-001",
                "CO-DOR-005",
                "CO-CDLE-001"
              ],
              "status": "VERIFIED"
            }
          ]
        },
        "name_search": {
          "name": "Names FAQs",
          "url": "https://www.coloradosos.gov/pubs/business/FAQs/entityNames.html",
          "source_id": "CO-SOS-002",
          "requirements": [
            {
              "text": "Name Availability checks a particular entity name; the Business Database Search shows similar records. Trade names and trademarks are excluded from the availability check; these searches answer different questions.",
              "source_ids": [
                "CO-SOS-002"
              ],
              "status": "VERIFIED"
            }
          ]
        },
        "state_registration": {
          "name": "Business Forms List",
          "url": "https://www.coloradosos.gov/pubs/business/forms_main.html",
          "source_id": "CO-SOS-001",
          "requirements": [
            {
              "text": "Use entity-specific articles or other formation documents, or the appropriate foreign-authority filing. Separate trade-name forms exist for individuals, reporting entities and non-reporting entities.",
              "source_ids": [
                "CO-SOS-001"
              ],
              "status": "VERIFIED"
            }
          ]
        },
        "tax_authority": {
          "name": "Sales Tax License",
          "url": "https://tax.colorado.gov/sales-tax-license",
          "source_id": "CO-DOR-001",
          "requirements": [
            {
              "text": "Colorado DOR administers state sales/use and wage-withholding accounts when applicable. Identify taxable activity, employee payments and any home-rule local obligations separately.",
              "source_ids": [
                "CO-DOR-001",
                "CO-DOR-003",
                "CO-DOR-004",
                "CO-DOR-005"
              ],
              "status": "VERIFIED"
            }
          ]
        },
        "tax_registration": {
          "name": "CR 0100 Business Registration",
          "url": "https://tax.colorado.gov/CR0100",
          "source_id": "CO-DOR-003",
          "requirements": [
            {
              "text": "CR 0100 is the DOR application for applicable sales-tax and wage-withholding accounts; select only the accounts that apply to the business.",
              "source_ids": ["CO-DOR-003"],
              "status": "VERIFIED"
            },
            {
              "text": "The state sales-tax license covers state and state-administered taxes; verify home-rule city licensing and collection separately through the local government.",
              "source_ids": ["CO-DOR-004"],
              "status": "VERIFIED"
            }
          ]
        },
        "licenses_permits": {
          "name": "Division of Professions and Occupations",
          "url": "https://dpo.colorado.gov/",
          "source_id": "CO-DORA-001",
          "requirements": [
            {
              "text": "Check the Colorado licensing authority for the proposed profession or activity and the city or county for local permits. Formation and tax registration do not complete these separate approvals.",
              "source_ids": [
                "CO-DORA-001"
              ],
              "status": "VERIFIED"
            }
          ],
          "statewide_general_license": null,
          "statewide_general_license_status": "unresolved/research-required"
        },
        "local_requirements_note": "Ask each city or county where the business operates about business licensing, zoning, occupancy, home-business and activity-specific permits. Check the responsible state licensing agency as well.",
        "employer_registration": {
          "name": "Starting a Business",
          "url": "https://cdle.colorado.gov/employers/starting-a-business",
          "source_id": "CO-CDLE-001",
          "requirements": [
            {
              "text": "CDLE directs employers to the UI account registration route. Determine UI liability and the appropriate account for the actual employer category; separately assess withholding, new-hire reporting and FAMLI obligations.",
              "source_ids": [
                "CO-CDLE-001",
                "CO-CDLE-003"
              ],
              "status": "VERIFIED"
            },
            {
              "text": "The official January 2026 FAMLI bulletin directs employers with Colorado employees, including employers with approved private plans, to update annual employee headcount in My FAMLI+ Employer and post/distribute the required program notice. FAMLI is a separate employer program; verify registration applicability and private-plan/local-government rules for the actual employer category.",
              "source_ids": [
                "CO-FAMLI-001"
              ],
              "status": "VERIFIED"
            },
            {
              "text": "Colorado new hires must be reported within 20 calendar days through the state child-support route; confirm the interactive submission method for the employer.",
              "source_ids": ["CO-CHILD-001"],
              "status": "VERIFIED"
            }
          ]
        },
        "unemployment_insurance": {
          "name": "Starting a Business",
          "url": "https://cdle.colorado.gov/employers/starting-a-business",
          "source_id": "CO-CDLE-001",
          "requirements": [
            {
              "text": "Use CDLE's employer liability guidance for the applicable general, household, agricultural, nonprofit or governmental category; do not use the workers compensation coverage rule as a UI liability test.",
              "source_ids": [
                "CO-CDLE-001"
              ],
              "status": "VERIFIED"
            }
          ]
        },
        "workers_compensation": {
          "name": "Workers Compensation Insurance Requirements",
          "url": "https://cdle.colorado.gov/dwc/employers/insurance-coverage",
          "source_id": "CO-DWC-001",
          "requirements": [
            {
              "text": "Colorado employers with employees generally must secure workers compensation coverage. CDLE identifies limited exceptions; confirm any claimed exception with the Division before relying on it.",
              "source_ids": [
                "CO-DWC-001"
              ],
              "status": "VERIFIED"
            },
            {
              "text": "The official rejection search covers construction sole proprietors/partners and qualifying corporate officers or LLC members with at least 10% ownership and participation in management or daily operations. Eligibility and a valid rejection must be confirmed; an owner election does not exempt other employees.",
              "source_ids": [
                "CO-DWC-002"
              ],
              "status": "VERIFIED"
            }
          ]
        },
        "ongoing_reporting": {
          "name": "Periodic Reports FAQs",
          "url": "https://www.sos.state.co.us/pubs/business/FAQs/reports.html",
          "source_id": "CO-SOS-003",
          "requirements": [
            {
              "text": "Reporting entities, including LLCs, corporations, nonprofits and covered foreign entities, file a Periodic Report every year. Confirm whether a partnership is a reporting entity rather than applying this universally.",
              "source_ids": [
                "CO-SOS-003"
              ],
              "status": "VERIFIED"
            },
            {
              "text": "The record's summary identifies its report month. Filing is allowed two months before or two months after that month without penalty. Trade-name renewal is a separate process with different entity treatment.",
              "source_ids": [
                "CO-SOS-003"
              ],
              "status": "VERIFIED"
            }
          ]
        },
        "registered_agent": {
          "name": "Registered Agent FAQs",
          "url": "https://www.coloradosos.gov/pubs/business/FAQs/regAgent.html",
          "source_id": "CO-SOS-004",
          "requirements": [
            {
              "text": "Use the current registered-agent eligibility, Colorado registered-office and identity/consent instructions. Do not rely on an older template or assume every proposed person is eligible.",
              "source_ids": [
                "CO-SOS-004"
              ],
              "status": "VERIFIED"
            }
          ]
        },
        "trade_name": {
          "name": "Business Forms List",
          "url": "https://www.coloradosos.gov/pubs/business/forms_main.html",
          "source_id": "CO-SOS-001",
          "requirements": [
            {
              "text": "Select the trade-name statement appropriate to the owner: individual, reporting entity, non-reporting entity or other category. The form list also provides separate renewal instructions; confirm which renewal rule applies.",
              "source_ids": [
                "CO-SOS-001"
              ],
              "status": "VERIFIED"
            }
          ]
        }
      },
      { state: "Connecticut", state_code: "CT", slug: "connecticut", publication_status: "coming_soon", public_url: "" },
      { state: "Delaware", state_code: "DE", slug: "delaware", publication_status: "coming_soon", public_url: "" },
      { state: "Florida", state_code: "FL", slug: "florida", publication_status: "coming_soon", public_url: "" },
      { state: "Georgia", state_code: "GA", slug: "georgia", publication_status: "coming_soon", public_url: "" },
      { state: "Hawaii", state_code: "HI", slug: "hawaii", publication_status: "coming_soon", public_url: "" },
      { state: "Idaho", state_code: "ID", slug: "idaho", publication_status: "coming_soon", public_url: "" },
      { state: "Illinois", state_code: "IL", slug: "illinois", publication_status: "coming_soon", public_url: "" },
      { state: "Indiana", state_code: "IN", slug: "indiana", publication_status: "coming_soon", public_url: "" },
      stagedState('Iowa', 'IA', 'iowa', {
        'SOS-001': ['Iowa Secretary of State', 'How do I form an LLC?', 'https://help.sos.iowa.gov/how-do-i-form-llc'],
        'SOS-002': ['Iowa Secretary of State', 'Business Entity Forms and Fees', 'https://sos.iowa.gov/businesses/business-entity-forms-and-fees'],
        'SOS-003': ['Iowa Secretary of State', 'Fast Track Filing', 'https://filings.sos.iowa.gov/', 'Online filing account; interactive destination.', 'official_search_index', 'manual_review_required'],
        'SOS-005': ['Iowa Secretary of State', 'Understanding Name Availability in Iowa', 'https://help.sos.iowa.gov/understanding-name-availability-iowa'],
        'SOS-006': ['Iowa Secretary of State', 'How do I file a Fictitious Name Resolution?', 'https://help.sos.iowa.gov/how-do-i-file-fictitious-name-resolution'],
        'SOS-004': ['Iowa Secretary of State', 'How Do I File a Biennial Report?', 'https://help.sos.iowa.gov/how-do-i-file-biennial-report', 'Current entity-specific fees need confirmation.', 'direct', 'reachable'],
        'DOR-001': ['Iowa Department of Revenue', 'Business Permit Registration', 'https://revenue.iowa.gov/business-permit-registration'],
        'DOR-002': ['Iowa Department of Revenue', 'GovConnectIowa', 'https://govconnect.iowa.gov/', 'Interactive tax-registration destination.', 'official_search_index', 'manual_review_required'],
        'IWD-001': ['Iowa Workforce Development', 'Employing Units', 'https://workforce.iowa.gov/employers/unemployment-insurance/unemployment-insurance-employer-handbook/employing-units'],
        'IWD-002': ['Iowa Workforce Development', 'UI Employer Systems', 'https://workforce.iowa.gov/employers/unemployment-insurance/systems', 'Agency identifies myIowaUI tax system; account interaction remains manual.', 'direct', 'reachable'],
        'DIAL-001': ['Iowa Department of Inspections, Appeals, and Licensing', 'Workers Compensation Compliance', 'https://dial.iowa.gov/hearings/workers-comp/compliance']
      }, {
        filing_authority: ['SOS-001', 'The Secretary of State handles Iowa LLC formation; the structure and out-of-state status determine the filing.'],
        official_business_portal: ['SOS-003', 'Fast Track Filing is the state filing destination; confirm the filing type in the account.'],
        name_search: ['SOS-005', 'Use the SOS Business Entity Search to research a proposed LLC or corporation name. Fast Track Filing also tests availability during formation; the agency makes the filing decision.'],
        state_registration: ['SOS-002', 'A domestic LLC files a Certificate of Organization for $50; a foreign LLC registration statement is $100. Other entity types have different forms and fees.'],
        tax_authority: ['DOR-001', 'The Department of Revenue administers business tax permits; determine which tax accounts apply.'],
        tax_registration: ['DOR-002', 'Use GovConnectIowa for applicable tax registration; the permit-registration instructions identify the available methods.'],
        licenses_permits: ['SOS-001', 'Determine professional, activity-specific and local licensing for the proposed operation separately from entity filing.', 'VERIFIED'],
        employer_registration: ['IWD-001', 'Employing units register with Iowa Workforce Development within 30 days of first wages to determine UI liability.'],
        unemployment_insurance: ['IWD-002', 'Use the Iowa Workforce Development official employer UI account route. Liability and special employer categories require a determination for the employing unit.', 'VERIFIED'],
        workers_compensation: ['DIAL-001', 'Most Iowa employers must carry workers compensation liability insurance or register as self-insured; review statutory exceptions.'],
        ongoing_reporting: ['SOS-002', 'Iowa LLC biennial reports are due in odd-numbered years from January 1 through April 1; the SOS lists $30 online and $45 paper filing fees. Other entity types use different years and fees.'],
        registered_agent: ['SOS-001', 'Check the current certificate instructions for the registered-agent and office requirements.'],
        trade_name: ['SOS-006', 'For an existing business entity adopting a fictitious name, Fast Track Filing directs an account holder to Business Filings, File A Document, Existing Entities, then Fictitious Name Resolution; search the entity and review and pay. The SOS forms schedule lists a $5 filing fee. Confirm the applicable entity and proposed use.', 'VERIFIED', ['SOS-002']]
      }, ['Confirm any entity-specific fictitious-name obligation beyond the SOS filing instructions.', 'Verify activity-specific license requirements for the proposed business.', 'Confirm any account-only tax/UI form that is essential to the selected employer category.', 'Complete a genuine mobile-width visual and keyboard review.']),
      {
        "state": "Kansas",
        "state_code": "KS",
        "slug": "kansas",
        "publication_status": "coming_soon",
        "public_url": "",
        "staging_status": "review_draft_prepared",
        "ein_module": "ein",
        "official_sources": [
          {
            "source_id": "KS-SOS-001",
            "authority": "Kansas Secretary of State",
            "title": "Register a Business",
            "url": "https://www.sos.ks.gov/businesses/register-a-business.html",
            "last_checked": "2026-10-04",
            "evidence_method": "direct",
            "evidence_note": "",
            "link_status": "reachable"
          },
          {
            "source_id": "KS-SOS-002",
            "authority": "Kansas Secretary of State",
            "title": "Business Name Availability",
            "url": "https://www.sos.ks.gov/eforms/BusinessEntity/NameAvailability.aspx",
            "last_checked": "2026-10-04",
            "evidence_method": "direct",
            "evidence_note": "",
            "link_status": "reachable"
          },
          {
            "source_id": "KS-SOS-003",
            "authority": "Kansas Secretary of State",
            "title": "Information Reports",
            "url": "https://sos.ks.gov/businesses/information-reports.html",
            "last_checked": "2026-10-04",
            "evidence_method": "direct",
            "evidence_note": "",
            "link_status": "reachable"
          },
          {
            "source_id": "KS-PORTAL-001",
            "authority": "State of Kansas",
            "title": "Business Center One Stop",
            "url": "https://ksbiz.kansas.gov/",
            "last_checked": "2026-10-04",
            "evidence_method": "direct",
            "evidence_note": "",
            "link_status": "reachable"
          },
          {
            "source_id": "KS-PORTAL-002",
            "authority": "State of Kansas",
            "title": "Obtain Business Licenses and Permits",
            "url": "https://ksbiz.kansas.gov/start/obtain-licenses-and-permits/",
            "last_checked": "2026-10-04",
            "evidence_method": "direct",
            "evidence_note": "",
            "link_status": "reachable"
          },
          {
            "source_id": "KS-PORTAL-003",
            "authority": "State of Kansas",
            "title": "Plan to Register a Business",
            "url": "https://ksbiz.kansas.gov/plan/register-a-business/",
            "last_checked": "2026-10-04",
            "evidence_method": "direct",
            "evidence_note": "",
            "link_status": "reachable"
          },
          {
            "source_id": "KS-DOR-001",
            "authority": "Kansas Department of Revenue",
            "title": "Business Tax Registration",
            "url": "https://www.ksrevenue.gov/busregistration.html",
            "last_checked": "2026-10-04",
            "evidence_method": "direct",
            "evidence_note": "",
            "link_status": "reachable"
          },
          {
            "source_id": "KS-DOR-002",
            "authority": "Kansas Department of Revenue",
            "title": "KS-1216 Business Tax Application",
            "url": "https://www.ksrevenue.gov/pub1216.html",
            "last_checked": "2026-10-04",
            "evidence_method": "direct",
            "evidence_note": "",
            "link_status": "reachable"
          },
          {
            "source_id": "KS-DOL-001",
            "authority": "Kansas Department of Labor",
            "title": "Unemployment Tax",
            "url": "https://www.dol.ks.gov/employers/employer-services/unemployment-tax",
            "last_checked": "2026-10-04",
            "evidence_method": "official_search_index",
            "evidence_note": "Direct retrieval blocked; employer liability and registration details require a direct current check.",
            "link_status": "access_blocked"
          },
          {
            "source_id": "KS-DOL-002",
            "authority": "Kansas Department of Labor",
            "title": "Employer Forms",
            "url": "https://www.dol.ks.gov/employers/employer-services/forms",
            "last_checked": "2026-10-15",
            "evidence_method": "official_search_index",
            "evidence_note": "Current official indexed forms page lists K-CNS 010 (Rev. 10-25), its 15-day status-report instruction, liability determination purpose and new-hire forms; direct fetch remains blocked.",
            "link_status": "access_blocked"
          },
          {
            "source_id": "KS-DOL-003",
            "authority": "Kansas Department of Labor",
            "title": "Workers Compensation Division",
            "url": "https://www.dol.ks.gov/workers-compensation/overview",
            "last_checked": "2026-10-04",
            "evidence_method": "official_search_index",
            "evidence_note": "Current official indexed content reviewed; direct retrieval blocked.",
            "link_status": "access_blocked"
          },
          {
            "source_id": "KS-LAW-001",
            "authority": "Kansas Legislature",
            "title": "K.S.A. 44-703 \u2014 Employer and employment definitions",
            "url": "https://www.kslegislature.gov/b2025_26/laws/044_000_0000_chapter/044_007_0000_article/044_007_0003_section/044_007_0003_k/",
            "last_checked": "2026-10-04",
            "evidence_method": "direct",
            "evidence_note": "Current official statute, subsection (h), reviewed; agency registration instructions remain independently unresolved.",
            "link_status": "reachable"
          }
        ],
        "last_verified": "2026-10-15",
        "next_scheduled_review": "2027-01-13",
        "verification_status": "research_required",
        "verification_scope": "Supported claims reviewed individually; unresolved items and blocked link checks prevent activation.",
        "unresolved_items": [
          "Verify the statewide general-business-license conclusion explicitly from a current official government source; do not infer it from the licensing directory.",
          "Directly verify current KDOL account-registration instructions and category guidance; liability thresholds are supported by K.S.A. 44-703, not inferred from another state.",
          "Recheck blocked KDOL workers-compensation and employer-form links before activation.",
          "Resolve the full trade/assumed-name treatment from an explicit official source.",
          "Complete desktop/mobile browser, keyboard and visual accessibility review before activation; the local browser runtime is unavailable in this session."
        ],
        "filing_authority": {
          "name": "Register a Business",
          "url": "https://www.sos.ks.gov/businesses/register-a-business.html",
          "source_id": "KS-SOS-001",
          "requirements": [
            {
              "text": "Kansas SOS registers corporations, LLCs, LLPs, LPs and other covered filing entities; applicable foreign entities must register as well.",
              "source_ids": [
                "KS-SOS-001"
              ],
              "status": "VERIFIED"
            }
          ]
        },
        "official_business_portal": {
          "name": "Business Center One Stop",
          "url": "https://ksbiz.kansas.gov/",
          "source_id": "KS-PORTAL-001",
          "requirements": [
            {
              "text": "Kansas Business One Stop links state formation, taxes, licenses and employer resources.",
              "source_ids": [
                "KS-PORTAL-001"
              ],
              "status": "VERIFIED"
            }
          ]
        },
        "name_search": {
          "name": "Business Name Availability",
          "url": "https://www.sos.ks.gov/eforms/BusinessEntity/NameAvailability.aspx",
          "source_id": "KS-SOS-002",
          "requirements": [
            {
              "text": "Use the official Name Availability tool and business search before submitting the entity filing. Confirm the chosen name under current SOS instructions.",
              "source_ids": [
                "KS-SOS-002"
              ],
              "status": "VERIFIED"
            }
          ]
        },
        "state_registration": {
          "name": "Register a Business",
          "url": "https://www.sos.ks.gov/businesses/register-a-business.html",
          "source_id": "KS-SOS-001",
          "requirements": [
            {
              "text": "Sole proprietors do not register with Kansas SOS. General partnerships are not required to register, but may file a Statement of Partnership Authority. Select the correct domestic or foreign filing for entities required to register.",
              "source_ids": [
                "KS-SOS-001"
              ],
              "status": "VERIFIED"
            }
          ]
        },
        "tax_authority": {
          "name": "Business Tax Registration",
          "url": "https://www.ksrevenue.gov/busregistration.html",
          "source_id": "KS-DOR-001",
          "requirements": [
            {
              "text": "KDOR administers state business tax registration separately from SOS formation and KDOL unemployment registration.",
              "source_ids": [
                "KS-DOR-001"
              ],
              "status": "VERIFIED"
            }
          ]
        },
        "tax_registration": {
          "name": "KS-1216 Business Tax Application",
          "url": "https://www.ksrevenue.gov/pub1216.html",
          "source_id": "KS-DOR-002",
          "requirements": [
            {
              "text": "Use KDOR's Customer Service Center or CR-16 application for applicable sales/use, withholding and other business-tax accounts. Requirements depend on activity; registration is not a universal professional license.",
              "source_ids": [
                "KS-DOR-002"
              ],
              "status": "VERIFIED"
            }
          ]
        },
        "ein_sequencing": {
          "text": "KDOR instructs applicants who intend to obtain an EIN to get it before completing the Kansas Business Tax Application. This state sequencing instruction does not decide federal EIN eligibility.",
          "source_ids": [
            "KS-DOR-002"
          ],
          "status": "VERIFIED"
        },
        "licenses_permits": {
          "name": "Obtain Business Licenses and Permits",
          "url": "https://ksbiz.kansas.gov/start/obtain-licenses-and-permits/",
          "source_id": "KS-PORTAL-002",
          "requirements": [
            {
              "text": "Check state licensing boards for your activity and the city or county for local business licenses and permits. Formation and tax registration do not establish that all operating approvals are complete.",
              "source_ids": [
                "KS-PORTAL-002"
              ],
              "status": "VERIFIED"
            }
          ],
          "statewide_general_license": null,
          "statewide_general_license_status": "unresolved/research-required"
        },
        "local_requirements_note": "Ask each city or county where the business operates about business licensing, zoning, occupancy, home-business and activity-specific permits. Check the responsible state licensing agency as well.",
        "employer_registration": {
          "name": "Employer Forms",
          "url": "https://www.dol.ks.gov/employers/employer-services/forms",
          "source_id": "KS-DOL-002",
          "requirements": [
            {
              "text": "KDOL's Status Report (K-CNS 010) supplies information for a UI liability determination; its employer forms page also lists new-hire reporting. Review instructions for the selected employer category.",
              "source_ids": [
                "KS-DOL-002"
              ],
              "status": "VERIFIED"
            },
            {
              "text": "Register for Kansas wage withholding with KDOR when the applicable payments require it. This is a separate obligation from unemployment insurance.",
              "source_ids": [
                "KS-DOR-002"
              ],
              "status": "VERIFIED"
            }
          ]
        },
        "unemployment_insurance": {
          "name": "Unemployment Tax",
          "url": "https://www.dol.ks.gov/employers/employer-services/unemployment-tax",
          "source_id": "KS-DOL-001",
          "requirements": [
            {
              "text": "Under K.S.A. 44-703(h), the general employer test includes $1,500 or more wages in any quarter of the current or preceding year, or at least one worker for part of a day in each of 20 different weeks in either year. Domestic and agricultural employment use separate tests; voluntary, successor and federal-conformity provisions can also establish liability.",
              "source_ids": [
                "KS-LAW-001"
              ],
              "status": "VERIFIED"
            },
            {
              "text": "Separate tests include domestic service with $1,000 or more cash remuneration in a quarter; agricultural labor with $20,000 or more cash remuneration in a quarter or at least 10 workers in each of 20 different weeks; and covered 501(c)(3) employers with four or more workers in each of 20 different weeks. These tests use the current or preceding year. Governmental employment and statutory exclusions require separate review; this list is not exhaustive.",
              "source_ids": [
                "KS-LAW-001"
              ],
              "status": "VERIFIED"
            },
            {
              "text": "KDOL lists Status Report K-CNS 010 for a liability determination. Account sequence and category-specific instructions depend on the employing unit; follow KDOL guidance for the actual employer.",
              "source_ids": [
                "KS-DOL-001",
                "KS-DOL-002"
              ],
              "status": "VERIFIED"
            }
          ]
        },
        "workers_compensation": {
          "name": "Workers Compensation Division",
          "url": "https://www.dol.ks.gov/workers-compensation/overview",
          "source_id": "KS-DOL-003",
          "requirements": [
            {
              "text": "Non-agricultural employers generally need coverage when gross annual payroll exceeds $20,000. Include wages paid in and outside Kansas in the calculation; corporate payroll includes family wages.",
              "source_ids": [
                "KS-DOL-003"
              ],
              "status": "VERIFIED"
            },
            {
              "text": "Certain agriculture, qualifying real-estate agents and other statutory exclusions apply. Proprietors, partners and LLC members differ from ordinary employees. Elections may allow coverage or an eligible owner's exclusion; they do not remove coverage duties for other employees.",
              "source_ids": [
                "KS-DOL-003"
              ],
              "status": "VERIFIED"
            }
          ]
        },
        "ongoing_reporting": {
          "name": "Information Reports",
          "url": "https://sos.ks.gov/businesses/information-reports.html",
          "source_id": "KS-SOS-003",
          "requirements": [
            {
              "text": "Information reports are filed every two years, keyed to the entity's odd/even formation year. For-profit businesses are due April 15 and not-for-profit businesses June 15 in the applicable report year.",
              "source_ids": [
                "KS-SOS-003"
              ],
              "status": "VERIFIED"
            },
            {
              "text": "Keep resident-agent and registered-office details current; tax, employer and license filings remain separate.",
              "source_ids": [
                "KS-SOS-003"
              ],
              "status": "VERIFIED"
            }
          ]
        },
        "registered_agent": {
          "name": "Plan to Register a Business",
          "url": "https://ksbiz.kansas.gov/plan/register-a-business/",
          "source_id": "KS-PORTAL-003",
          "requirements": [
            {
              "text": "Review Kansas resident-agent eligibility and registered-office instructions for the entity. Use a qualified Kansas agent and keep the official address current.",
              "source_ids": [
                "KS-PORTAL-003"
              ],
              "status": "VERIFIED"
            }
          ]
        },
        "trade_name": {
          "name": "Register a Business",
          "url": "https://www.sos.ks.gov/businesses/register-a-business.html",
          "source_id": "KS-SOS-001",
          "requirements": [
            {
              "text": "The SOS name-reservation application reserves a future entity name; it does not register an assumed, fictitious, trade or DBA name.",
              "source_ids": [
                "KS-SOS-001"
              ],
              "status": "VERIFIED"
            },
            {
              "text": "Name reservation is not a trade-name filing. Check any assumed-name obligation for the proposed entity, activity and locality with the responsible authority; no blanket filing exemption is asserted.",
              "source_ids": [
                "KS-PORTAL-002"
              ],
              "status": "VERIFIED"
            }
          ]
        }
      },
      { state: "Kentucky", state_code: "KY", slug: "kentucky", publication_status: "coming_soon", public_url: "" },
      stagedState('Louisiana', 'LA', 'louisiana', {
        'SOS-001': ['Louisiana Secretary of State', 'Start a Business', 'https://www.sos.la.gov/business-services/start-a-business'],
        'SOS-002': ['Louisiana Secretary of State', 'Forms and Fee Schedule', 'https://www.sos.la.gov/business-services/forms-fee-schedule'],
        'SOS-003': ['Louisiana Secretary of State', 'GeauxBiz', 'https://geauxbiz.sos.la.gov/', 'Interactive filing route; manual account review pending.', 'official_search_index', 'manual_review_required'],
        'SOS-004': ['Louisiana Secretary of State', 'Search Louisiana Business Filings', 'https://coraweb.sos.la.gov/commercialsearch/commercialsearch.aspx', 'Official search with reCAPTCHA; manual completion pending.', 'official_search_index', 'manual_review_required'],
        'SOS-005': ['Louisiana Secretary of State', 'Business Filings Frequently Asked Questions', 'https://www.sos.la.gov/business-services/frequently-asked-questions'],
        'DOR-001': ['Louisiana Department of Revenue', 'Business Registration', 'https://revenue.louisiana.gov/businesses/general-resources/business-registration/'],
        'DOR-002': ['Louisiana Department of Revenue', 'LaTAP', 'https://latap.revenue.louisiana.gov/', 'Interactive tax portal.', 'official_search_index', 'manual_review_required'],
        'LWC-001': ['Louisiana Workforce Commission', 'UI Employer Account Information', 'https://www.laworks.net/UnemploymentInsurance/UI_EmployerAccountInformation.asp'],
        'LWC-002': ['Louisiana Workforce Commission', 'Employer Registration', 'https://laors9.laworks.net/lastarsregistration', 'Interactive UI registration route.', 'official_search_index', 'manual_review_required'],
        'LWC-003': ['Louisiana Workforce Commission', 'Workers Compensation Coverage FAQ', 'https://www.laworks.net/FAQs/FAQ_WorkComp_EmployerCoverage.asp']
        ,'LAW-001': ['Louisiana Legislature', 'Revised Statutes 12:1308.1', 'https://legis.la.gov/legis/Law.aspx?d=76256']
      }, {
        filing_authority: ['SOS-001', 'The Secretary of State provides entity filing and start-up instructions; select the correct domestic or foreign form.'],
        official_business_portal: ['SOS-003', 'GeauxBiz is the online business filing portal; confirm account steps and any applicable local requirements.'],
        name_search: ['SOS-005', 'The SOS directs a preliminary proposed-name search through its Commercial Database. Search without the corporate ending; the search returns identical or similar records and does not itself reserve the name.'],
        state_registration: ['SOS-002', 'Domestic LLC Articles of Organization, form #365, cost $125; foreign LLC form #972 costs $185. Filing options and additional charges should be checked at submission.'],
        tax_authority: ['DOR-001', 'The Department of Revenue directs businesses to determine sales, withholding and other state tax accounts.'],
        tax_registration: ['DOR-002', 'Register applicable tax accounts through LaTAP according to Revenue instructions.'],
        licenses_permits: ['SOS-001', 'Check the responsible agency for occupation- or industry-specific licensing and the locality for permits. Applicable approvals depend on activity and location.', 'VERIFIED'],
        employer_registration: ['LWC-001', 'Every employing unit completes the state unemployment application for a liability determination; entity formation alone does not create the UI account.'],
        unemployment_insurance: ['LWC-002', 'Use the Workforce Commission employer-registration route to determine UI liability; employer categories have different tests.'],
        workers_compensation: ['LWC-003', 'Review the Workers Compensation coverage FAQ for covered employment and specific excluded worker categories.'],
        ongoing_reporting: ['LAW-001', 'A Louisiana LLC annual report is due on or before the anniversary date of organization. The SOS lists a $35 fee and directs online annual reporting through GeauxBiz or the business record in its Commercial Database.', 'VERIFIED', ['SOS-002', 'SOS-005']],
        registered_agent: ['SOS-002', 'LLC filings distinguish registered office and agent; review form #365 instructions before filing.'],
        trade_name: ['SOS-005', 'The SOS permits a person, corporation, LLC or partnership to apply for a trade name; its fee schedule lists form #309 at $95. The SOS says a DBA is not filed with its office. Determine the appropriate filing and local requirements for the proposed use.', 'VERIFIED', ['SOS-002']]
      }, ['Confirm which trade-name or parish DBA filing applies to the proposed entity and use.', 'Verify activity-specific license requirements for the proposed business.', 'Confirm any account-only GeauxBiz, LaTAP or Workforce Commission step essential to the selected filing.', 'Complete a genuine mobile-width visual and keyboard review.']),
      { state: "Maine", state_code: "ME", slug: "maine", publication_status: "coming_soon", public_url: "" },
      { state: "Maryland", state_code: "MD", slug: "maryland", publication_status: "coming_soon", public_url: "" },
      { state: "Massachusetts", state_code: "MA", slug: "massachusetts", publication_status: "coming_soon", public_url: "" },
      { state: "Michigan", state_code: "MI", slug: "michigan", publication_status: "coming_soon", public_url: "" },
      { state: "Minnesota", state_code: "MN", slug: "minnesota", publication_status: "coming_soon", public_url: "" },
      stagedState('Mississippi', 'MS', 'mississippi', {
        'SOS-001': ['Mississippi Secretary of State', 'Business Services and External Affairs', 'https://www.sos.ms.gov/business-services-external-affairs'],
        'SOS-002': ['Mississippi Secretary of State', 'Business Filing Portal', 'https://corp.sos.ms.gov/corp/', 'Interactive filing route.', 'official_search_index', 'manual_review_required'],
        'SOS-003': ['Mississippi Secretary of State', 'Services and Fees (revised October 2024)', 'https://www.sos.ms.gov/sites/default/files/fees_and_forms/Services%20%26%20Fees%20Document.pdf', 'Official fee schedule directly reviewed; select the entity-specific filing.', 'direct', 'reachable'],
        'SOS-004': ['Mississippi Secretary of State', 'Annual Reports', 'https://www.sos.ms.gov/business-services/annual-reports'],
        'SOS-005': ['Mississippi Secretary of State', 'Registered Agents', 'https://www.sos.ms.gov/business-services-external-affairs/registered-agents'],
        'DOR-001': ['Mississippi Department of Revenue', 'Register for Taxes', 'https://www.dor.ms.gov/business/sales-use-tax/register-taxes'],
        'DOR-002': ['Mississippi Department of Revenue', 'Taxpayer Access Point', 'https://tap.dor.ms.gov/', 'Interactive tax-registration destination.', 'official_search_index', 'manual_review_required'],
        'MDES-001': ['Mississippi Department of Employment Security', 'Register with Us', 'https://mdes.ms.gov/employers/register-with-us/'],
        'MDES-002': ['Mississippi Department of Employment Security', 'Access MS Tax', 'https://accessmstax.mdes.ms.gov/', 'Interactive UI portal.', 'official_search_index', 'manual_review_required'],
        'MWCC-001': ['Mississippi Workers Compensation Commission', 'Workers Compensation Facts', 'https://www.mwcc.ms.gov/pdf/WCFacts2013.pdf', 'Historical 2013 agency overview; current section 71-3-5 text was supplied separately as LAW-001.', 'unresolved', 'manual_review_required'],
        'LAW-001': ['Mississippi Workers Compensation Commission', 'Commission-supplied Mississippi Code Annotated §71-3-5 (2026 Westlaw text)', 'https://www.sos.ms.gov/publications-external-affairs/mississippi-law', 'Commission supplied the five-page statute text on October 14, 2026; Westlaw states current through laws effective July 17, 2026. The SOS URL is the official code entry point, not a public link to the supplied PDF. Section addresses five regularly employed workers, excluded categories, voluntary coverage, and a written owner election with specified employee-count effect.', 'agency_supplied_statute', 'manual_review_required', '2026-10-14'],
        'COURT-001': ['Mississippi Court of Appeals', '2025 opinion applying section 71-3-5', 'https://courts.ms.gov/images/Opinions/CO188462.pdf', 'December 2025 opinion confirms the five-employee statutory trigger; does not settle all exceptions.', 'direct', 'reachable'],
        'SOS-006': ['Mississippi Secretary of State', 'Business FAQs', 'https://www.sos.ms.gov/business-services/business-faqs', 'SOS explains current online filing menus and annual-report submission.', 'direct', 'reachable']
      }, {
        filing_authority: ['SOS-001', 'The Secretary of State handles Mississippi entity filings; select the correct form for domestic or foreign status.'],
        official_business_portal: ['SOS-006', 'Create or use a Business Services account; after login choose formation, foreign registration, annual reports or amendments under Business Filings.'],
        name_search: ['SOS-002', 'Confirm proposed name availability within the SOS system before filing.', 'unresolved/research-required'],
        state_registration: ['SOS-003', 'The SOS services-and-fees schedule lists a $50 Certificate of Formation for a Mississippi LLC and a $250 Application for Registration of a Foreign LLC. Select the correct entity filing in the SOS portal.'],
        tax_authority: ['DOR-001', 'The Department of Revenue administers applicable sales, use and other business tax accounts.'],
        tax_registration: ['DOR-002', 'Use Taxpayer Access Point for applicable tax registration according to DOR instructions.'],
        licenses_permits: ['SOS-001', 'Check industry-specific state licensing and local permits; statewide general-license applicability remains unverified.', 'unresolved/research-required'],
        employer_registration: ['MDES-001', 'MDES separates employment-service registration from the business registration used for UI tax reporting and payment.'],
        unemployment_insurance: ['MDES-002', 'Use the MDES new-business tax registration route for unemployment tax when applicable; confirm liability categories.', 'unresolved/research-required'],
        workers_compensation: ['LAW-001', 'Mississippi generally requires workers compensation coverage for qualifying private employers with five or more regularly employed workers, subject to statutory exclusions and other applicable provisions. Section 71-3-5 identifies excluded categories, voluntary coverage, and a written election by qualifying sole proprietors, partners and corporate employees owning at least 15 percent of stock to be exempt from coverage and the five-worker count. Whether a particular worker counts depends on the law and employment relationship; consult the Mississippi Workers Compensation Commission and, when necessary, a qualified Mississippi attorney for the proposed operation.', 'VERIFIED', ['COURT-001']],
        ongoing_reporting: ['SOS-004', 'For-profit corporation and LLC annual reports are due April 15, nonprofit reports May 15; reports are filed online. The SOS fee schedule lists no fee for a Mississippi LLC report and $250 for a foreign LLC report.', 'VERIFIED', ['SOS-003']],
        registered_agent: ['SOS-005', 'A noncommercial registered agent must have a physical Mississippi address and consent to serve; a commercial registered agent follows a separate registration process. Confirm the selected agent in the filing portal.'],
        trade_name: ['SOS-003', 'The SOS fee schedule lists Fictitious Business Name Registration at $25. Confirm whether the proposed name and entity require or elect this filing before relying on it.', 'unresolved/research-required']
      }, ['Determine any workers-compensation exclusion, owner election and employee count for the proposed operation with the Commission or qualified Mississippi counsel.', 'Confirm current fictitious-name applicability; the $25 fee is verified.', 'Verify activity-specific licensing for the proposed business.', 'Confirm any account-only TAP or MDES form essential to the selected filing.', 'Complete a genuine mobile-width visual and keyboard review.'], '2026-10-14'),
      {
        "state": "Missouri",
        "state_code": "MO",
        "slug": "missouri",
        "publication_status": "coming_soon",
        "public_url": "",
        "staging_status": "review_draft_prepared",
        "ein_module": "ein",
        "official_sources": [
          {
            "source_id": "MO-SOS-001",
            "authority": "Missouri Secretary of State",
            "title": "Starting a Business",
            "url": "https://www.sos.mo.gov/business/corporations/startbusiness",
            "last_checked": "2026-10-04",
            "evidence_method": "official_search_index",
            "evidence_note": "Official current page reviewed through web retrieval; direct request blocked.",
            "link_status": "access_blocked"
          },
          {
            "source_id": "MO-SOS-002",
            "authority": "Missouri Secretary of State",
            "title": "Corporations FAQs",
            "url": "https://www.sos.mo.gov/business/corporations/faqs",
            "last_checked": "2026-10-04",
            "evidence_method": "official_search_index",
            "evidence_note": "Official current page reviewed through web retrieval; direct request blocked.",
            "link_status": "access_blocked"
          },
          {
            "source_id": "MO-SOS-003",
            "authority": "Missouri Secretary of State",
            "title": "Steps for Starting a Business",
            "url": "https://www.sos.mo.gov/business/outreach/starting_steps",
            "last_checked": "2026-10-04",
            "evidence_method": "official_search_index",
            "evidence_note": "Official indexed startup sequence reviewed; direct access requires recheck.",
            "link_status": "access_blocked"
          },
          {
            "source_id": "MO-SOS-004",
            "authority": "Missouri Secretary of State",
            "title": "Online Filing Resources",
            "url": "https://s1.sos.mo.gov/business/outreach/stepbystepguides",
            "last_checked": "2026-10-04",
            "evidence_method": "official_search_index",
            "evidence_note": "Official indexed filing guides reviewed.",
            "link_status": "access_blocked"
          },
          {
            "source_id": "MO-SOS-005",
            "authority": "Missouri Secretary of State",
            "title": "Online Annual and Biennial Registration Reports",
            "url": "https://www.sos.mo.gov/fileonline/reports",
            "last_checked": "2026-10-13",
            "evidence_method": "direct",
            "evidence_note": "Official reporting instructions and filing entry point; account flow needs manual review.",
            "link_status": "reachable"
          },
          {
            "source_id": "MO-SOS-006",
            "authority": "Missouri Secretary of State",
            "title": "Corporation Filing Requirements",
            "url": "https://www.sos.mo.gov/business/corporations/filings",
            "last_checked": "2026-10-13",
            "evidence_method": "direct",
            "evidence_note": "Corporate registration-report deadline guidance.",
            "link_status": "reachable"
          },
          {
            "source_id": "MO-DOR-001",
            "authority": "Missouri Department of Revenue",
            "title": "Register a Business Location",
            "url": "https://dor.mo.gov/register-business/",
            "last_checked": "2026-10-04",
            "evidence_method": "direct",
            "evidence_note": "",
            "link_status": "reachable"
          },
          {
            "source_id": "MO-DES-001",
            "authority": "Missouri Department of Labor and Industrial Relations",
            "title": "Unemployment Insurance Tax",
            "url": "https://labor.mo.gov/des/employers",
            "last_checked": "2026-10-04",
            "evidence_method": "direct",
            "evidence_note": "",
            "link_status": "reachable"
          },
          {
            "source_id": "MO-DES-002",
            "authority": "Missouri Department of Labor and Industrial Relations",
            "title": "Liability for Unemployment",
            "url": "https://labor.mo.gov/des/employers/liability",
            "last_checked": "2026-10-04",
            "evidence_method": "direct",
            "evidence_note": "",
            "link_status": "reachable"
          },
          {
            "source_id": "MO-DWC-001",
            "authority": "Missouri Department of Labor and Industrial Relations",
            "title": "Workers Compensation for Employers",
            "url": "https://labor.mo.gov/dwc/employers",
            "last_checked": "2026-10-04",
            "evidence_method": "direct",
            "evidence_note": "",
            "link_status": "reachable"
          },
          {
            "source_id": "MO-DWC-002",
            "authority": "Missouri Department of Labor and Industrial Relations",
            "title": "Workers Compensation Coverage FAQ",
            "url": "https://labor.mo.gov/faqs/knowledge-base/does-employer-have-carry-workers-compensation-insurance",
            "last_checked": "2026-10-04",
            "evidence_method": "official_search_index",
            "evidence_note": "Official current indexed FAQ reviewed.",
            "link_status": "reachable"
          },
          {
            "source_id": "MO-DWC-003",
            "authority": "Missouri Department of Labor and Industrial Relations",
            "title": "Workers Compensation Insurance \u2014 requirements and exemptions",
            "url": "https://labor.mo.gov/dwc/employers/insurance",
            "last_checked": "2026-10-04",
            "evidence_method": "direct",
            "evidence_note": "",
            "link_status": "reachable"
          }
        ],
        "last_verified": "2026-10-04",
        "next_scheduled_review": "2027-01-02",
        "verification_status": "research_required",
        "verification_scope": "Supported claims reviewed individually; unresolved items and blocked link checks prevent activation.",
        "unresolved_items": [
          "Verify the statewide general-business-license conclusion explicitly from a current official government source; do not infer it from the licensing directory.",
          "Recheck blocked SOS formation and FAQ destinations; confirm entity-specific report account and eligible biennial elections in the interactive filing portal.",
          "Reconcile special owner, religious and motor-carrier elections against current DWC instructions before activation; the ordinary threshold and agency-listed exemption categories are verified.",
          "Complete desktop/mobile browser, keyboard and visual accessibility review before activation; the local browser runtime is unavailable in this session."
        ],
        "filing_authority": {
          "name": "Starting a Business",
          "url": "https://www.sos.mo.gov/business/corporations/startbusiness",
          "source_id": "MO-SOS-001",
          "requirements": [
            {
              "text": "SOS handles Missouri corporation, LLC and other covered entity filings. Applicable out-of-state entities require authorization to transact business; review the rules for the actual activity.",
              "source_ids": [
                "MO-SOS-001"
              ],
              "status": "VERIFIED"
            }
          ]
        },
        "official_business_portal": {
          "name": "Steps for Starting a Business",
          "url": "https://www.sos.mo.gov/business/outreach/starting_steps",
          "source_id": "MO-SOS-003",
          "requirements": [
            {
              "text": "Missouri SOS's startup sequence separates formation, tax and unemployment registration, insurance and licensing.",
              "source_ids": [
                "MO-SOS-003"
              ],
              "status": "VERIFIED"
            }
          ]
        },
        "name_search": {
          "name": "Starting a Business",
          "url": "https://www.sos.mo.gov/business/corporations/startbusiness",
          "source_id": "MO-SOS-001",
          "requirements": [
            {
              "text": "Search existing entity names through the SOS business portal. The entity name must meet distinguishability requirements; name research and reservation do not create exclusive trademark rights.",
              "source_ids": [
                "MO-SOS-001"
              ],
              "status": "VERIFIED"
            }
          ]
        },
        "state_registration": {
          "name": "Starting a Business",
          "url": "https://www.sos.mo.gov/business/corporations/startbusiness",
          "source_id": "MO-SOS-001",
          "requirements": [
            {
              "text": "Corporations and LLCs are created by filing the relevant articles. Sole proprietorships and general partnerships can begin without SOS entity-creation filings, but fictitious-name registration may apply.",
              "source_ids": [
                "MO-SOS-001"
              ],
              "status": "VERIFIED"
            }
          ]
        },
        "tax_authority": {
          "name": "Register a Business Location",
          "url": "https://dor.mo.gov/register-business/",
          "source_id": "MO-DOR-001",
          "requirements": [
            {
              "text": "DOR registers applicable sales/use, withholding, corporate-income and other business-tax accounts based on the business's activity.",
              "source_ids": [
                "MO-DOR-001"
              ],
              "status": "VERIFIED"
            }
          ]
        },
        "tax_registration": {
          "name": "Register a Business Location",
          "url": "https://dor.mo.gov/register-business/",
          "source_id": "MO-DOR-001",
          "requirements": [
            {
              "text": "DOR's online new-business registration includes sales, vendor's and consumer's use, withholding, unemployment, tire/battery fee and corporate income tax options. Select only the applicable accounts and keep their separate agency responsibilities clear.",
              "source_ids": [
                "MO-DOR-001"
              ],
              "status": "VERIFIED"
            }
          ]
        },
        "licenses_permits": {
          "name": "Corporations FAQs",
          "url": "https://www.sos.mo.gov/business/corporations/faqs",
          "source_id": "MO-SOS-002",
          "requirements": [
            {
              "text": "Check state licensing boards for your activity and the city or county for local business licenses and permits. Formation and tax registration do not establish that all operating approvals are complete.",
              "source_ids": [
                "MO-SOS-002"
              ],
              "status": "VERIFIED"
            },
            {
              "text": "SOS does not issue business licenses. Its FAQ directs businesses to local government; professional and activity licenses are separate. This alone does not prove a statewide absence of all general-license requirements.",
              "source_ids": [
                "MO-SOS-002"
              ],
              "status": "VERIFIED"
            }
          ],
          "statewide_general_license": null,
          "statewide_general_license_status": "unresolved/research-required"
        },
        "local_requirements_note": "Ask each city or county where the business operates about business licensing, zoning, occupancy, home-business and activity-specific permits. Check the responsible state licensing agency as well.",
        "employer_registration": {
          "name": "Register a Business Location",
          "url": "https://dor.mo.gov/register-business/",
          "source_id": "MO-DOR-001",
          "requirements": [
            {
              "text": "Use the online registration pathway for applicable withholding and unemployment accounts, then manage UI obligations with the Division of Employment Security.",
              "source_ids": [
                "MO-DOR-001"
              ],
              "status": "VERIFIED"
            }
          ]
        },
        "unemployment_insurance": {
          "name": "Liability for Unemployment",
          "url": "https://labor.mo.gov/des/employers/liability",
          "source_id": "MO-DES-002",
          "requirements": [
            {
              "text": "A general business becomes liable under tests including $1,500 in wages in a calendar quarter, a worker on part of a day in twenty different weeks, FUTA liability with a Missouri worker, or successor liability.",
              "source_ids": [
                "MO-DES-002"
              ],
              "status": "VERIFIED"
            },
            {
              "text": "Household employers have a $1,000 cash-wage quarterly test; agricultural employers have $20,000/quarter or ten-worker/twenty-week tests. 501(c)(3) organizations, government and religious employers have separate rules. These are not the workers compensation headcount thresholds.",
              "source_ids": [
                "MO-DES-002"
              ],
              "status": "VERIFIED"
            }
          ]
        },
        "workers_compensation": {
          "name": "Workers Compensation for Employers",
          "url": "https://labor.mo.gov/dwc/employers",
          "source_id": "MO-DWC-001",
          "requirements": [
            {
              "text": "Coverage generally starts at five employees; construction employers must cover one or more. Count full-time and part-time workers, and review covered family/owner classifications rather than applying a payroll-size test.",
              "source_ids": [
                "MO-DWC-001"
              ],
              "status": "VERIFIED"
            },
            {
              "text": "Employers below the applicable threshold or with exempt employees may elect coverage. Sole proprietors and partners are not personally covered unless they elect it; close family employees and LLC members are presumed covered unless they opt out. Consult the official exemptions guidance for the complete categories.",
              "source_ids": [
                "MO-DWC-002"
              ],
              "status": "VERIFIED"
            },
            {
              "text": "DWC lists specific exempt categories, including farm labor, domestic and occasional private-household work, qualifying real-estate agents and direct sellers, certain unpaid nonprofit volunteers and certain youth/inter-school event officials. Railroad, postal and maritime workers have separate federal-law treatment. Apply the category conditions directly; an owner election is not a blanket exemption for employees.",
              "source_ids": [
                "MO-DWC-003"
              ],
              "status": "VERIFIED"
            }
          ]
        },
        "ongoing_reporting": {
          "name": "Online Annual and Biennial Registration Reports",
          "url": "https://www.sos.mo.gov/fileonline/reports",
          "source_id": "MO-SOS-005",
          "requirements": [
            {
              "text": "Missouri LLCs do not file an SOS annual report. LPs also do not have that annual filing. LLP and LLLP registration lasts one year and requires renewal to continue. Corporate registration reports are separate.",
              "source_ids": [
                "MO-SOS-002"
              ],
              "status": "VERIFIED"
            },
            {
              "text": "Corporations formed or qualified after July 1, 2003 file annual registration reports by the end of the formation month (or qualification month); earlier entities use their last report month. Eligible biennial elections and nonprofit treatment differ. The official report portal requires an account.",
              "source_ids": ["MO-SOS-005", "MO-SOS-006"],
              "status": "VERIFIED"
            }
          ]
        },
        "registered_agent": {
          "name": "Corporations FAQs",
          "url": "https://www.sos.mo.gov/business/corporations/faqs",
          "source_id": "MO-SOS-002",
          "requirements": [
            {
              "text": "Maintain the required registered agent and registered office for covered entities. Failure to maintain an agent can lead to dissolution or loss of authorized status.",
              "source_ids": [
                "MO-SOS-002"
              ],
              "status": "VERIFIED"
            }
          ]
        },
        "trade_name": {
          "name": "Starting a Business",
          "url": "https://www.sos.mo.gov/business/corporations/startbusiness",
          "source_id": "MO-SOS-001",
          "requirements": [
            {
              "text": "A business operating under a name other than its true name must register a fictitious name with SOS. This filing is separate from formation and does not secure exclusive rights to the name.",
              "source_ids": [
                "MO-SOS-001"
              ],
              "status": "VERIFIED"
            }
          ]
        }
      },
      { state: "Montana", state_code: "MT", slug: "montana", publication_status: "coming_soon", public_url: "" },
      stagedState('Nebraska', 'NE', 'nebraska', {
        'SOS-001': ['Nebraska Secretary of State', 'New Business Information', 'https://sos.nebraska.gov/business-services/new-business-information'],
        'SOS-002': ['Nebraska Secretary of State', 'Forms and Fee Information', 'https://sos.nebraska.gov/business-services/forms-and-fee-information'],
        'SOS-003': ['Nebraska Secretary of State', 'Annual and Biennial Reporting', 'https://sos.nebraska.gov/business-services/annual-biennial-reporting'],
        'SOS-004': ['Nebraska Secretary of State', 'Corporate Document eDelivery', 'https://www.nebraska.gov/apps-sos-edocs/'],
        'SOS-005': ['Nebraska Secretary of State', 'Corporate and Business Search', 'https://www.nebraska.gov/sos/corp/corpsearch.cgi', 'Public search has reCAPTCHA; formal name availability is requested in writing.', 'direct', 'manual_review_required'],
        'SOS-006': ['Nebraska Secretary of State', 'Name Procedures', 'https://sos.nebraska.gov/business-services/name-procedures'],
        'DOR-001': ['Nebraska Department of Revenue', 'Register Your New Business Online', 'https://revenue.nebraska.gov/businesses/register-your-new-business-online'],
        'DOR-002': ['Nebraska Department of Revenue', 'Starting a Business in Nebraska', 'https://revenue.nebraska.gov/businesses/starting-business-nebraska'],
        'DOL-001': ['Nebraska Department of Labor', 'Employer Resources', 'https://dol.nebraska.gov/UIBenefits/EmployerResources/NEworksEmployerResources', 'Agency specifies UI tax account application in NEworks.', 'direct', 'reachable'],
        'DOL-002': ['Nebraska Department of Labor', 'NEworks', 'https://neworks.nebraska.gov/', 'Interactive account destination.', 'official_search_index', 'manual_review_required'],
        'DOL-003': ['Nebraska Department of Labor', 'UI Tax Application', 'https://dol.nebraska.gov/webdocs/getfile/898a0f75-8cbc-46f2-9120-abcae12d961a'],
        'DOL-004': ['Nebraska Department of Labor', 'Unemployment Tax Account Instructions', 'https://dol.nebraska.gov/uitax'],
        'LAW-001': ['Nebraska Legislature', 'Revised Statute 21-192: LLC fees', 'https://nebraskalegislature.gov/laws/statutes.php?statute=21-192'],
        'LAW-002': ['Nebraska Legislature', 'Revised Statute 21-125: LLC biennial report', 'https://nebraskalegislature.gov/laws/statutes.php?statute=21-125'],
        'LAW-003': ['Nebraska Legislature', 'Revised Statute 87-210: trade-name registration', 'https://nebraskalegislature.gov/laws/statutes.php?statute=87-210'],
        'LAW-004': ['Nebraska Legislature', 'Revised Statute 21-113: LLC office and agent', 'https://nebraskalegislature.gov/laws/statutes.php?statute=21-113'],
        'WCC-001': ['Nebraska Workers Compensation Court', 'Employer FAQ', 'https://www.newcc.gov/employers/employer-frequently-asked-questions']
      }, {
        filing_authority: ['SOS-001', 'The SOS startup guidance distinguishes entity filings; confirm domestic versus foreign structure.'],
        official_business_portal: ['SOS-004', 'Use the SOS document eDelivery service to select forming a new entity, qualifying a foreign entity, registering a trade name or filing for an existing entity; upload the selected document. The announced replacement filing system is scheduled for December 2026.', 'VERIFIED', ['SOS-002']],
        name_search: ['SOS-005', 'Use the public search for registered records, but request a formal name-availability check in writing from the SOS at sos.corp@nebraska.gov, by fax or by mail. The public search alone does not determine availability.', 'VERIFIED', ['SOS-006']],
        state_registration: ['SOS-002', 'A Nebraska domestic LLC files a Certificate of Organization; a foreign LLC applies for a Certificate of Authority. The SOS lists $100 online or $110 in office for either filing and a $10 certificate charge for the foreign authority; statute 21-192 also specifies $10 for a certificate. Select the listed form and submit it through document eDelivery.', 'VERIFIED', ['LAW-001', 'SOS-004']],
        tax_authority: ['DOR-002', 'The Department of Revenue lists the state tax accounts that may apply to a new business.'],
        tax_registration: ['DOR-001', 'Use the Department of Revenue online new-business registration for applicable tax accounts.'],
        licenses_permits: ['SOS-001', 'Identify regulated activities and local permits separately for the proposed operation; entity filing alone does not determine these approvals.', 'VERIFIED'],
        employer_registration: ['DOL-003', 'General employer UI liability includes $1,500 or more gross wages in a calendar quarter or at least one worker for a portion of a day in 20 different weeks; household, agricultural, nonprofit, government, transfer and out-of-state employers have distinct rules. Use the agency application to determine liability.'],
        unemployment_insurance: ['DOL-004', 'The Department of Labor directs UI tax account setup, wage reports and payments through NEworks; start with its Establishing Your NDOL Tax Account instructions. Special employer categories use the agency application for a liability determination.'],
        workers_compensation: ['WCC-001', 'Nebraska employers subject to the Act obtain coverage from a licensed insurer or receive authorization to self-insure; assess exceptions.'],
        ongoing_reporting: ['LAW-002', 'Domestic and authorized foreign LLCs file a biennial report between January 1 and April 1 in odd-numbered years, beginning in the odd year after formation or authority. The general LLC filing fee is $25 electronically or $30 in writing under section 21-192.', 'VERIFIED', ['LAW-001']],
        registered_agent: ['LAW-004', 'A Nebraska LLC continuously maintains an in-state office and an agent for service of process; a foreign LLC with authority maintains an in-state agent. The agent must be a Nebraska resident individual or a person authorized to transact business in Nebraska.'],
        trade_name: ['LAW-003', 'A person adopting a Nebraska trade name may register it with the SOS; the statutory application fee is $100 electronically or $110 in writing. Review the form for the proposed name and applicant.']
      }, ['Confirm any registration timing or special UI category that the agency application does not explain.', 'Verify activity-specific licenses for the proposed business.', 'Complete a genuine mobile-width visual and keyboard review.']),
      { state: "Nevada", state_code: "NV", slug: "nevada", publication_status: "coming_soon", public_url: "" },
      { state: "New Hampshire", state_code: "NH", slug: "new-hampshire", publication_status: "coming_soon", public_url: "" },
      { state: "New Jersey", state_code: "NJ", slug: "new-jersey", publication_status: "coming_soon", public_url: "" },
      stagedState('New Mexico', 'NM', 'new-mexico', {
        'SOS-001': ['New Mexico Secretary of State', 'Business Services', 'https://www.sos.nm.gov/business-services/'],
        'SOS-002': ['New Mexico Secretary of State', 'Enterprise Business Portal', 'https://enterprise.sos.nm.gov/', 'Interactive online-only forms.', 'official_search_index', 'manual_review_required'],
        'SOS-003': ['New Mexico Secretary of State', 'Enterprise Business Forms', 'https://enterprise.sos.nm.gov/forms/business/', 'Current public form descriptions display a $50 nonrefundable fee for Domestic LLC Articles of Organization and $100 for Foreign LLC Certificate of Registration; filing itself requires login.', 'direct', 'reachable', '2026-10-14'],
        'TRD-001': ['New Mexico Taxation and Revenue Department', 'Who Must Register a Business?', 'https://www.tax.newmexico.gov/businesses/who-must-register-a-business/'],
        'TRD-002': ['New Mexico Taxation and Revenue Department', 'Online Services', 'https://www.tax.newmexico.gov/online-services/'],
        'DWS-001': ['New Mexico Department of Workforce Solutions', 'UI Tax Information', 'https://www.dws.state.nm.us/UI-Tax-Information', 'Agency blocks automated content review; employer account route needs manual confirmation.', 'official_search_index', 'access_blocked'],
        'DWS-002': ['New Mexico Department of Workforce Solutions', 'Employer UI Tax Registration', 'https://ui.dws.state.nm.us/Employer/Core/Navigate.aspx?Go=Revenue.Registration.EmployerRegistration', 'Agency registration destination; an account is required for submission.', 'official_search_index', 'manual_review_required'],
        'WCA-002': ['New Mexico Workers Compensation Administration', 'Frequently Asked Questions', 'https://www.workerscomp.nm.gov/faqs/'],
        'WCA-001': ['New Mexico Workers Compensation Administration', 'Employer Compliance', 'https://www.workerscomp.nm.gov/bureaus/employer-compliance/'],
        'SOS-004': ['New Mexico Secretary of State', 'Business Search', 'https://enterprise.sos.nm.gov/business-search', 'Interactive search; SOS filing guide describes the name/Business ID lookup.', 'official_search_index', 'manual_review_required'],
        'SOS-005': ['New Mexico Secretary of State', 'Business Online Filing Help (December 2024)', 'https://www.sos.nm.gov/business-services/user-guides/', 'SOS user-guide page links the official filing manual; form-specific fees appear in Enterprise descriptions.', 'direct', 'reachable'],
        'RULE-001': ['New Mexico State Records Center and Archives', '12.3.4.11–12 NMAC, LLC filings and agents', 'https://www.srca.nm.gov/parts/title12/12.003.0004.html', 'Official administrative rule identifies domestic articles, foreign registration and registered agent/office; legacy references to the commission do not override current SOS online process.', 'direct', 'reachable'],
        'SOS-006': ['New Mexico Secretary of State', 'Business resources and fictitious-name form', 'https://www.sos.nm.gov/business-services/resources/', 'Linked fictitious-name PDF is a corporation resolution for an unavailable corporate name; it is not a general LLC DBA application.', 'direct', 'reachable'],
        'LAW-001': ['New Mexico Legislature', '2021 Chapter 68, sections 7–8 (53-19-3 and 53-19-11 NMSA)', 'https://www.nmlegis.gov/Sessions/21%20Regular/final/SB0202.PDF', 'Signed law effective July 1, 2021: domestic LLC articles state a different name proposed for New Mexico business; amendment articles include it.', 'direct', 'reachable', '2026-10-14'],
        'LAW-002': ['New Mexico Legislature', '2003 final SB 379, section 54 (53-19-48 NMSA)', 'https://www.nmlegis.gov/Sessions/03%20Regular/FinalVersions/SB0379.pdf', 'Foreign LLC registration application states its name and, if different, the name proposed for New Mexico business; the old paper/commission mechanics do not describe current Enterprise filing.', 'direct', 'reachable', '2026-10-14']
      }, {
        filing_authority: ['SOS-001', 'The SOS now requires online business filings; paper business applications are no longer accepted.'],
        official_business_portal: ['SOS-005', 'In SOS Enterprise, sign in, choose Forms, then Business and the entity type, and select File Online. Upload the required registered-agent acceptance PDF; the form description displays its filing fee and the My Business Work Queue tracks review.'],
        name_search: ['SOS-005', 'Use the Enterprise Business Search to inspect the proposed entity name or Business ID; the agency evaluates the actual application after submission.', 'VERIFIED', ['SOS-004']],
        state_registration: ['SOS-003', 'A domestic LLC files Articles of Organization ($50 nonrefundable application fee); a foreign LLC files a Certificate of Registration ($100 nonrefundable application fee) before transacting business. These amounts appear in the current public Enterprise form descriptions; review the selected form before payment.', 'VERIFIED', ['RULE-001', 'SOS-005']],
        tax_authority: ['TRD-001', 'Businesses meeting New Mexico registration criteria must obtain a Business Tax Identification Number; check tax types and applicability.'],
        tax_registration: ['TRD-002', 'Use the Taxation and Revenue online services for applicable business tax registration; the Business Tax ID application is free.'],
        licenses_permits: ['SOS-001', 'Check professional, activity and local permits; statewide general-license applicability has not been conclusively verified.', 'unresolved/research-required'],
        employer_registration: ['DWS-001', 'Determine unemployment tax liability and registration with the Department of Workforce Solutions.'],
        unemployment_insurance: ['DWS-002', 'New employers subject to UI tax register through the DWS Unemployment Insurance Tax Self-Service System. The official employer registration page creates an Employer Account Number; determine liability and any special category using agency instructions.'],
        workers_compensation: ['WCA-002', 'Coverage generally applies at three or more workers and to licensed construction activities regardless of headcount. The WCA counts part-time, seasonal and paid family workers; executive owners may elect exclusion from their own coverage but still count toward the three-worker threshold. Confirm the entity and activity-specific exceptions.'],
        ongoing_reporting: ['SOS-003', 'Check entity-specific ongoing reports and deadlines in the current online forms; do not assume a universal LLC annual report.', 'unresolved/research-required'],
        registered_agent: ['RULE-001', 'Domestic and foreign LLCs continuously maintain a New Mexico registered agent and office; upload the agent Statement of Acceptance PDF with the Enterprise application.', 'VERIFIED', ['SOS-005']],
        trade_name: ['LAW-001', 'A domestic LLC proposing to transact business under a different name states that name in its articles of organization; articles of amendment include the different name. The foreign LLC registration statute likewise asks for a different proposed New Mexico business name. Confirm with the SOS whether another LLC fictitious-name filing applies and how the current Enterprise forms handle the proposed use.', 'unresolved/research-required', ['LAW-002', 'SOS-006']]
      }, ['Confirm whether a domestic or foreign LLC has any recurring SOS report and its deadline.', 'Confirm whether an LLC using another name needs a separate fictitious-name filing and the current Enterprise procedure for domestic and foreign LLCs.', 'Confirm any remaining workers-compensation exception for the proposed activity.', 'Verify activity-specific licenses and any account-only tax step essential to the proposed business.', 'Complete a genuine mobile-width visual and keyboard review.'], '2026-10-14'),
      { state: "New York", state_code: "NY", slug: "new-york", publication_status: "coming_soon", public_url: "" },
      { state: "North Carolina", state_code: "NC", slug: "north-carolina", publication_status: "coming_soon", public_url: "" },
      { state: "North Dakota", state_code: "ND", slug: "north-dakota", publication_status: "coming_soon", public_url: "" },
      { state: "Ohio", state_code: "OH", slug: "ohio", publication_status: "coming_soon", public_url: "" },
      {
        state: "Oklahoma",
        ein_module: "ein",
        state_code: "OK",
        slug: "oklahoma",
        publication_status: "published",
        public_url: "/business-registration/oklahoma/",
        filing_authority: {
          name: "Oklahoma Secretary of State",
          url: "https://www.sos.ok.gov/",
          source_id: "OK-SOS-001"
        },
        official_business_portal: {
          name: "Oklahoma Business Hub",
          url: "https://oklahoma.gov/business/launch/register-your-business.html",
          source_id: "OK-PORTAL-001"
        },
        name_search: {
          name: "Oklahoma Secretary of State Name Availability Search",
          url: "https://www.sos.ok.gov/corp/corpNameAvailability.aspx",
          source_id: "OK-SOS-002"
        },
        state_registration: {
          name: "Oklahoma Secretary of State Business Filing Department",
          url: "https://www.sos.ok.gov/corp/filing.aspx",
          forms_url: "https://www.sos.ok.gov/business/forms.aspx",
          source_id: "OK-SOS-003"
        },
        tax_authority: {
          name: "Oklahoma Tax Commission",
          url: "https://oklahoma.gov/tax/businesses.html",
          source_id: "OK-OTC-001"
        },
        tax_registration: {
          name: "Oklahoma Taxpayer Access Point",
          url: "https://oktap.tax.ok.gov/OkTAP/Web/_/",
          start_url: "https://oklahoma.gov/tax/businesses/new-business-center.html",
          source_id: "OK-OTC-002"
        },
        licenses_permits: {
          name: "Oklahoma Licenses and Permits",
          url: "https://oklahoma.gov/business/operate/licenses-and-permits.html",
          agency_directory_url: "https://oklahoma.gov/stateagency.html",
          source_id: "OK-PORTAL-002"
        },
        employer_registration: {
          name: "Oklahoma Filings for Businesses with Employees",
          url: "https://oklahoma.gov/business/launch/filings-for-businesses-with-employees.html",
          source_id: "OK-EMP-001"
        },
        unemployment_insurance: {
          name: "Oklahoma Employment Security Commission Employer Tax",
          url: "https://oklahoma.gov/oesc/employers/tax.html",
          source_id: "OK-OESC-001"
        },
        workers_compensation: {
          name: "Oklahoma Workers' Compensation Commission",
          url: "https://www.wcc.ok.gov/",
          source_id: "OK-WCC-001"
        },
        ongoing_reporting: {
          name: "Oklahoma Secretary of State Business Forms and Filing Information",
          url: "https://www.sos.ok.gov/business/forms.aspx",
          source_id: "OK-SOS-004"
        },
        official_sources: [
          { source_id: "OK-SOS-001", authority: "Oklahoma Secretary of State", title: "Secretary of State", url: "https://www.sos.ok.gov/", last_checked: "2026-08-28" },
          { source_id: "OK-PORTAL-001", authority: "State of Oklahoma", title: "Register Your Business", url: "https://oklahoma.gov/business/launch/register-your-business.html", last_checked: "2026-08-28" },
          { source_id: "OK-PORTAL-003", authority: "State of Oklahoma", title: "Legal Structure", url: "https://oklahoma.gov/business/plan/legal-structure.html", last_checked: "2026-08-28" },
          { source_id: "OK-PORTAL-004", authority: "State of Oklahoma", title: "Out-of-State Requirements", url: "https://oklahoma.gov/business/operate/out-of-state-requirements.html", last_checked: "2026-08-28" },
          { source_id: "OK-PORTAL-005", authority: "State of Oklahoma", title: "Find an Agency", url: "https://oklahoma.gov/stateagency.html", last_checked: "2026-08-28" },
          { source_id: "OK-SOS-002", authority: "Oklahoma Secretary of State", title: "Name Availability Search", url: "https://www.sos.ok.gov/corp/corpNameAvailability.aspx", last_checked: "2026-08-28" },
          { source_id: "OK-SOS-003", authority: "Oklahoma Secretary of State", title: "Business Filing Department", url: "https://www.sos.ok.gov/corp/filing.aspx", last_checked: "2026-08-28" },
          { source_id: "OK-SOS-004", authority: "Oklahoma Secretary of State", title: "Business Forms", url: "https://www.sos.ok.gov/business/forms.aspx", last_checked: "2026-08-28" },
          { source_id: "OK-SOS-005", authority: "Oklahoma Secretary of State", title: "Registered Business Search", url: "https://www.sos.ok.gov/corp/corpInquiryFind.aspx", last_checked: "2026-08-28" },
          { source_id: "OK-PORTAL-002", authority: "State of Oklahoma", title: "Licenses and Permits", url: "https://oklahoma.gov/business/operate/licenses-and-permits.html", last_checked: "2026-08-28" },
          { source_id: "OK-OTC-001", authority: "Oklahoma Tax Commission", title: "Business Taxes", url: "https://oklahoma.gov/tax/businesses.html", last_checked: "2026-08-28" },
          { source_id: "OK-OTC-002", authority: "Oklahoma Tax Commission", title: "New Business Center", url: "https://oklahoma.gov/tax/businesses/new-business-center.html", last_checked: "2026-08-28" },
          { source_id: "OK-OTC-003", authority: "Oklahoma Tax Commission", title: "Oklahoma Taxpayer Access Point", url: "https://oktap.tax.ok.gov/OkTAP/Web/_/", last_checked: "2026-08-28" },
          { source_id: "OK-OTC-004", authority: "Oklahoma Tax Commission", title: "Franchise Tax Elimination Announcement", url: "https://oklahoma.gov/tax/newsroom/2023/07-26-23.html", last_checked: "2026-08-28" },
          { source_id: "OK-EMP-001", authority: "State of Oklahoma", title: "Filings for Businesses with Employees", url: "https://oklahoma.gov/business/launch/filings-for-businesses-with-employees.html", last_checked: "2026-08-28" },
          { source_id: "OK-OESC-001", authority: "Oklahoma Employment Security Commission", title: "Employer Tax", url: "https://oklahoma.gov/oesc/employers/tax.html", last_checked: "2026-08-28" },
          { source_id: "OK-OESC-002", authority: "Oklahoma Employment Security Commission", title: "New Hire Reporting", url: "https://oklahoma.gov/oesc/employers/new-hire-reporting.html", last_checked: "2026-08-28" },
          { source_id: "OK-WCC-001", authority: "Oklahoma Workers' Compensation Commission", title: "Workers' Compensation Commission", url: "https://www.wcc.ok.gov/", last_checked: "2026-08-28" },
          { source_id: "IRS-EIN-001", authority: "Internal Revenue Service", title: "Employer Identification Number", url: "https://www.irs.gov/businesses/employer-identification-number", last_checked: "2026-08-28" },
          { source_id: "IRS-EIN-002", authority: "Internal Revenue Service", title: "Get an Employer Identification Number", url: "https://www.irs.gov/businesses/small-businesses-self-employed/get-an-employer-identification-number", last_checked: "2026-08-28" }
        ],
        last_verified: "2026-08-28",
        next_scheduled_review: "2026-11-28",
        verification_status: "current"
      },
      { state: "Oregon", state_code: "OR", slug: "oregon", publication_status: "coming_soon", public_url: "" },
      { state: "Pennsylvania", state_code: "PA", slug: "pennsylvania", publication_status: "coming_soon", public_url: "" },
      { state: "Rhode Island", state_code: "RI", slug: "rhode-island", publication_status: "coming_soon", public_url: "" },
      { state: "South Carolina", state_code: "SC", slug: "south-carolina", publication_status: "coming_soon", public_url: "" },
      { state: "South Dakota", state_code: "SD", slug: "south-dakota", publication_status: "coming_soon", public_url: "" },
      { state: "Tennessee", state_code: "TN", slug: "tennessee", publication_status: "coming_soon", public_url: "" },
      {
        "state": "Texas",
        "state_code": "TX",
        "slug": "texas",
        "publication_status": "coming_soon",
        "public_url": "",
        "staging_status": "review_draft_prepared",
        "ein_module": "ein",
        "official_sources": [
          {
            "source_id": "TX-SOS-001",
            "authority": "Texas Secretary of State",
            "title": "Business structures and formation",
            "url": "https://www.sos.state.tx.us/corp/businessstructure.shtml",
            "last_checked": "2026-10-04",
            "evidence_method": "direct",
            "evidence_note": "",
            "link_status": "reachable"
          },
          {
            "source_id": "TX-SOS-002",
            "authority": "Texas Secretary of State",
            "title": "Name Filings FAQs",
            "url": "https://www.sos.texas.gov/corp/namefilingsfaqs.shtml",
            "last_checked": "2026-10-04",
            "evidence_method": "direct",
            "evidence_note": "",
            "link_status": "reachable"
          },
          {
            "source_id": "TX-SOS-003",
            "authority": "Texas Secretary of State",
            "title": "Business Organizations Forms",
            "url": "https://www.sos.state.tx.us/corp/forms_boc.shtml",
            "last_checked": "2026-10-04",
            "evidence_method": "direct",
            "evidence_note": "",
            "link_status": "reachable"
          },
          {
            "source_id": "TX-GOV-001",
            "authority": "Office of the Texas Governor",
            "title": "Business Permit Office",
            "url": "https://gov.texas.gov/business/page/business-permits-office",
            "last_checked": "2026-10-04",
            "evidence_method": "direct",
            "evidence_note": "",
            "link_status": "reachable"
          },
          {
            "source_id": "TX-GOV-002",
            "authority": "Office of the Texas Governor",
            "title": "Start a Business in Texas",
            "url": "https://gov.texas.gov/business/page/start-a-business",
            "last_checked": "2026-10-04",
            "evidence_method": "direct",
            "evidence_note": "",
            "link_status": "reachable"
          },
          {
            "source_id": "TX-CPA-001",
            "authority": "Texas Comptroller of Public Accounts",
            "title": "Texas Sales and Use Tax Permit",
            "url": "https://comptroller.texas.gov/taxes/permit/",
            "last_checked": "2026-10-04",
            "evidence_method": "direct",
            "evidence_note": "",
            "link_status": "reachable"
          },
          {
            "source_id": "TX-CPA-002",
            "authority": "Texas Comptroller of Public Accounts",
            "title": "Franchise Tax",
            "url": "https://comptroller.texas.gov/taxes/franchise/",
            "last_checked": "2026-10-04",
            "evidence_method": "direct",
            "evidence_note": "",
            "link_status": "reachable"
          },
          {
            "source_id": "TX-CPA-003",
            "authority": "Texas Comptroller of Public Accounts",
            "title": "No Tax Due Reporting for Report Years 2024 and Later",
            "url": "https://comptroller.texas.gov/taxes/franchise/ntd-rpt-updates-2024.php",
            "last_checked": "2026-10-04",
            "evidence_method": "direct",
            "evidence_note": "",
            "link_status": "reachable"
          },
          {
            "source_id": "TX-TWC-001",
            "authority": "Texas Workforce Commission",
            "title": "Register for Unemployment Tax",
            "url": "https://www.twc.texas.gov/services/register-tax",
            "last_checked": "2026-10-13",
            "evidence_method": "official_search_index",
            "evidence_note": "Current agency page and its unemployment-tax program instructions identify registration within ten days of liability; account submission remains interactive.",
            "link_status": "access_blocked"
          },
          {
            "source_id": "TX-TWC-002",
            "authority": "Texas Workforce Commission",
            "title": "Unemployment Insurance Law - Coverage Issues",
            "url": "https://efte.twc.texas.gov/ui_law_coverage_issues.html",
            "last_checked": "2026-10-04",
            "evidence_method": "direct",
            "evidence_note": "",
            "link_status": "reachable"
          },
          {
            "source_id": "TX-TDI-001",
            "authority": "Texas Department of Insurance",
            "title": "Employer resources",
            "url": "https://www.tdi.texas.gov/wc/employer/index.html",
            "last_checked": "2026-10-04",
            "evidence_method": "direct",
            "evidence_note": "",
            "link_status": "reachable"
          },
          {
            "source_id": "TX-TDI-002",
            "authority": "Texas Department of Insurance",
            "title": "Workers compensation coverage categories",
            "url": "https://www.tdi.texas.gov/wc/employer/coverage.html",
            "last_checked": "2026-10-04",
            "evidence_method": "direct",
            "evidence_note": "",
            "link_status": "reachable"
          },
          {
            "source_id": "TX-TDI-003",
            "authority": "Texas Department of Insurance",
            "title": "Required coverage notice for government construction projects",
            "url": "https://www.tdi.texas.gov/forms/dwc/notice8.pdf",
            "last_checked": "2026-10-04",
            "evidence_method": "direct",
            "evidence_note": "",
            "link_status": "reachable"
          },
          {
            "source_id": "TX-SOS-004",
            "authority": "Texas Secretary of State",
            "title": "Formation of Texas Entities FAQ \u2014 annual and periodic reports",
            "url": "https://www.sos.state.tx.us/corp/formationfaqs.shtml",
            "last_checked": "2026-10-04",
            "evidence_method": "direct",
            "evidence_note": "",
            "link_status": "reachable"
          },
          {
            "source_id": "TX-SOS-005",
            "authority": "Texas Secretary of State",
            "title": "Nonprofit Corporation Periodic Reports FAQ",
            "url": "https://www.sos.state.tx.us/corp/nonprofitfaqs.shtml",
            "last_checked": "2026-10-04",
            "evidence_method": "direct",
            "evidence_note": "",
            "link_status": "reachable"
          }
        ],
        "last_verified": "2026-10-04",
        "next_scheduled_review": "2027-01-02",
        "verification_status": "research_required",
        "verification_scope": "Supported claims reviewed individually; unresolved items and blocked link checks prevent activation.",
        "unresolved_items": [
          "Confirm any account-only TWC step needed by the specific employer category; the public registration rule and destination are verified from current agency instructions.",
          "Complete desktop/mobile browser, keyboard and visual accessibility review before activation; the local browser runtime is unavailable in this session."
        ],
        "filing_authority": {
          "name": "Business structures and formation",
          "url": "https://www.sos.state.tx.us/corp/businessstructure.shtml",
          "source_id": "TX-SOS-001",
          "requirements": [
            {
              "text": "The Secretary of State handles formation filings for Texas filing entities, including LLCs and corporations.",
              "source_ids": [
                "TX-SOS-001"
              ],
              "status": "VERIFIED"
            }
          ]
        },
        "official_business_portal": {
          "name": "Start a Business in Texas",
          "url": "https://gov.texas.gov/business/page/start-a-business",
          "source_id": "TX-GOV-002",
          "requirements": [
            {
              "text": "The Governor's startup guide separates structure and formation from tax, licensing and employer obligations.",
              "source_ids": [
                "TX-GOV-002"
              ],
              "status": "VERIFIED"
            }
          ]
        },
        "name_search": {
          "name": "Name Filings FAQs",
          "url": "https://www.sos.texas.gov/corp/namefilingsfaqs.shtml",
          "source_id": "TX-SOS-002",
          "requirements": [
            {
              "text": "Use SOS name-availability instructions and SOSDirect to research an entity name. Preliminary clearance is not a final filing decision or permission to infringe another person's name rights.",
              "source_ids": [
                "TX-SOS-002"
              ],
              "status": "VERIFIED"
            }
          ]
        },
        "state_registration": {
          "name": "Business structures and formation",
          "url": "https://www.sos.state.tx.us/corp/businessstructure.shtml",
          "source_id": "TX-SOS-001",
          "requirements": [
            {
              "text": "LLCs and corporations are formed through SOS filings. A sole proprietorship or general partnership does not use an LLC or corporate formation filing; assumed-name requirements can still apply.",
              "source_ids": [
                "TX-SOS-001"
              ],
              "status": "VERIFIED"
            }
          ]
        },
        "tax_authority": {
          "name": "Franchise Tax",
          "url": "https://comptroller.texas.gov/taxes/franchise/",
          "source_id": "TX-CPA-002",
          "requirements": [
            {
              "text": "The Comptroller administers state business taxes. Franchise tax applies to taxable entities formed in Texas or doing business in Texas, subject to statutory exclusions and exemptions.",
              "source_ids": [
                "TX-CPA-002"
              ],
              "status": "VERIFIED"
            }
          ]
        },
        "tax_registration": {
          "name": "Texas Sales and Use Tax Permit",
          "url": "https://comptroller.texas.gov/taxes/permit/",
          "source_id": "TX-CPA-001",
          "requirements": [
            {
              "text": "Review sales/use tax permit requirements if engaged in Texas and selling, leasing or renting taxable goods or providing taxable services. Use the Comptroller's permit application, and check separate rules for remote sellers and marketplace sales.",
              "source_ids": [
                "TX-CPA-001"
              ],
              "status": "VERIFIED"
            }
          ]
        },
        "licenses_permits": {
          "name": "Business Permit Office",
          "url": "https://gov.texas.gov/business/page/business-permits-office",
          "source_id": "TX-GOV-001",
          "requirements": [
            {
              "text": "Texas does not require a statewide general business license. State activity/professional permits and city or county requirements can still apply.",
              "source_ids": [
                "TX-GOV-001"
              ],
              "status": "VERIFIED"
            }
          ],
          "statewide_general_license": false,
          "statewide_general_license_status": "VERIFIED"
        },
        "local_requirements_note": "Contact the city and county for local licensing and permits. Ask the county appraisal district or tax office about local business and property taxes.",
        "employer_registration": {
          "name": "Unemployment Tax Registration",
          "url": "https://www.twc.texas.gov/services/register-tax",
          "source_id": "TX-TWC-001",
          "requirements": [
            {
              "text": "Register with TWC within ten days of becoming liable for unemployment tax. Use the agency's current tax-account registration page; the account application itself may require interactive steps.",
              "source_ids": [
                "TX-TWC-001"
              ],
              "status": "VERIFIED"
            },
            {
              "text": "Before hiring, review the state employer resources linked by the Governor's startup guide, including new-hire reporting and workplace obligations. The UI registration is separate from entity formation and sales-tax registration.",
              "source_ids": [
                "TX-GOV-002"
              ],
              "status": "VERIFIED"
            }
          ]
        },
        "unemployment_insurance": {
          "name": "Unemployment Insurance Law - Coverage Issues",
          "url": "https://efte.twc.texas.gov/ui_law_coverage_issues.html",
          "source_id": "TX-TWC-002",
          "requirements": [
            {
              "text": "General employers can become liable after paying $1,500 or more in a calendar quarter, or employing at least one worker on part of a day in 20 different weeks in the current or preceding year. FUTA liability and successor rules also matter.",
              "source_ids": [
                "TX-TWC-002"
              ],
              "status": "VERIFIED"
            },
            {
              "text": "Domestic, agricultural, nonprofit and governmental employers have separate tests or exclusions. Do not apply the general-employer threshold to every employer.",
              "source_ids": [
                "TX-TWC-002"
              ],
              "status": "VERIFIED"
            }
          ]
        },
        "workers_compensation": {
          "name": "Employer resources",
          "url": "https://www.tdi.texas.gov/wc/employer/index.html",
          "source_id": "TX-TDI-001",
          "requirements": [
            {
              "text": "Most private employers may choose workers compensation coverage. Non-subscribers still have employee/state notices and specified injury, illness and fatality reporting duties; lack of required coverage must not be treated as lack of duties.",
              "source_ids": [
                "TX-TDI-001"
              ],
              "status": "VERIFIED"
            },
            {
              "text": "Texas governmental entities must have coverage. Government construction projects carry coverage requirements for contractors and persons providing project services. Review the applicable public contract and DWC rules.",
              "source_ids": [
                "TX-TDI-002",
                "TX-TDI-003"
              ],
              "status": "VERIFIED"
            }
          ]
        },
        "ongoing_reporting": {
          "name": "Franchise Tax",
          "url": "https://comptroller.texas.gov/taxes/franchise/",
          "source_id": "TX-CPA-002",
          "requirements": [
            {
              "text": "Franchise reporting is generally due May 15, moved to the next business day when it falls on a weekend or holiday. The no-tax-due threshold for report years 2026 and 2027 is $2,650,000; use the appropriate report-year rules.",
              "source_ids": [
                "TX-CPA-002"
              ],
              "status": "VERIFIED"
            },
            {
              "text": "Being at or below the threshold generally removes the No Tax Due Report, but the applicable Public Information Report or Ownership Information Report remains required. Qualifying new veteran-owned businesses and passive entities have different reporting treatment.",
              "source_ids": [
                "TX-CPA-003"
              ],
              "status": "VERIFIED"
            },
            {
              "text": "Texas domestic LLPs file an SOS annual report by June 1 in each year after the registration takes effect. Texas and registered foreign nonprofit corporations file a periodic report when SOS requests it, no more often than once every four years. Other entity types have different maintenance filings; the Comptroller franchise workflow is not a universal SOS annual report.",
              "source_ids": [
                "TX-SOS-004",
                "TX-SOS-005"
              ],
              "status": "VERIFIED"
            }
          ]
        },
        "registered_agent": {
          "name": "Business Organizations Forms",
          "url": "https://www.sos.state.tx.us/corp/forms_boc.shtml",
          "source_id": "TX-SOS-003",
          "requirements": [
            {
              "text": "Use your entity's current SOS formation instructions to confirm registered-agent eligibility, consent and the Texas registered-office requirements. Keep the agent and office information current.",
              "source_ids": [
                "TX-SOS-003"
              ],
              "status": "VERIFIED"
            }
          ]
        },
        "trade_name": {
          "name": "Name Filings FAQs",
          "url": "https://www.sos.texas.gov/corp/namefilingsfaqs.shtml",
          "source_id": "TX-SOS-002",
          "requirements": [
            {
              "text": "An assumed-name filing depends on structure. Listed filing entities use SOS; sole proprietors and general partnerships generally use the appropriate county clerk. SOS assumed-name filers are not also required to file at county level.",
              "source_ids": [
                "TX-SOS-002"
              ],
              "status": "VERIFIED"
            }
          ]
        }
      },
      { state: "Utah", state_code: "UT", slug: "utah", publication_status: "coming_soon", public_url: "" },
      { state: "Vermont", state_code: "VT", slug: "vermont", publication_status: "coming_soon", public_url: "" },
      { state: "Virginia", state_code: "VA", slug: "virginia", publication_status: "coming_soon", public_url: "" },
      { state: "Washington", state_code: "WA", slug: "washington", publication_status: "coming_soon", public_url: "" },
      { state: "West Virginia", state_code: "WV", slug: "west-virginia", publication_status: "coming_soon", public_url: "" },
      { state: "Wisconsin", state_code: "WI", slug: "wisconsin", publication_status: "coming_soon", public_url: "" },
      { state: "Wyoming", state_code: "WY", slug: "wyoming", publication_status: "coming_soon", public_url: "" }
    ]
  };
  // Phase 1 release candidate only. Production changes only after a separate merge/deployment approval.
  const phaseOne = new Set(['TX', 'KS', 'AR', 'MO', 'CO', 'LA', 'NE', 'IA']);
  for (const state of window.NINZ_BUSINESS_REGISTRATION.states) {
    if (!phaseOne.has(state.state_code)) continue;
    state.publication_status = 'published';
    state.public_url = `/business-registration/${state.slug}/`;
    state.verification_status = 'general_guidance_verified';
    state.verification_scope = 'General educational claims reviewed; business-specific conditions remain.';
  }

  // Current official-resource guides supersede earlier research-only records.
  const resourceGuides = {
  "NM": {
    "sources": [
      {
        "title": "Secretary of State business portal",
        "url": "https://enterprise.sos.nm.gov/"
      },
      {
        "title": "Business filing user guides",
        "url": "https://www.sos.nm.gov/business-services/user-guides/"
      },
      {
        "title": "Taxation and Revenue business registration",
        "url": "https://www.tax.newmexico.gov/businesses/who-must-register-a-business/"
      },
      {
        "title": "New Mexico Business Navigator",
        "url": "https://biz.nm.gov/business-navigator/"
      },
      {
        "title": "Workers’ Compensation Administration employer compliance",
        "url": "https://www.workerscomp.nm.gov/bureaus/employer-compliance/"
      }
    ],
    "sections": [
      {
        "title": "Search the proposed name and choose the filing",
        "text": "Use Public Business Search to review existing names. Then use the Secretary of State filing instructions for the business structure and domestic or out-of-state status that fit your situation. The portal links to registered-agent paperwork.",
        "source": 0
      },
      {
        "title": "Prepare the entity application",
        "text": "Read Business Online Filing Help before opening an application. Have the proposed entity name, addresses and agent information ready. Follow the selected form for required attachments and review the filing amount shown by the state.",
        "source": 1
      },
      {
        "title": "Review New Mexico tax accounts",
        "text": "Use the Taxation and Revenue Department’s registration guidance to determine which state taxes apply to your activities, including gross receipts or employer withholding. Retain the account confirmation with the entity filing.",
        "source": 2
      },
      {
        "title": "Plan for licenses and employees",
        "text": "Use the state Business Navigator to check industry licenses, workplace hiring steps and insurance. Ask your municipality or county about permission to operate at the proposed address.",
        "source": 3
      },
      {
        "title": "Check coverage before hiring",
        "text": "Ask the Employer Compliance Bureau about workers’ compensation for your workforce and industry. Record the agency’s determination alongside your hiring checklist.",
        "source": 4
      }
    ],
    "limits": "Confirm the filing for your entity type, current fees, employer coverage and local permits with the responsible offices before proceeding.",
    "date": "2026-11-30"
  },
  "MS": {
    "sources": [
      {
        "title": "Secretary of State business FAQs",
        "url": "https://www.sos.ms.gov/business-services/business-faqs"
      },
      {
        "title": "Secretary of State registered agents",
        "url": "https://www.sos.ms.gov/business-services-external-affairs/registered-agents"
      },
      {
        "title": "Department of Revenue registration",
        "url": "https://www.dor.ms.gov/business/sales-use-tax/register-taxes"
      },
      {
        "title": "Department of Employment Security employer registration",
        "url": "https://mdes.ms.gov/employers/register-with-us/"
      },
      {
        "title": "Secretary of State business welcome packet",
        "url": "https://www.sos.ms.gov/content/documents/Business/Business_WelcomePacket2022.pdf"
      }
    ],
    "sections": [
      {
        "title": "Choose the correct business filing",
        "text": "Search the Secretary of State business records and use Business Filings for the applicable formation or foreign registration. Keep the business ID and use the same system to check whether and when an annual report is due.",
        "source": 0
      },
      {
        "title": "Identify the registered agent",
        "text": "Check that your chosen registered agent can accept service at a physical address in Mississippi. Use the Secretary of State’s registered-agent guidance to update the appointment when it changes.",
        "source": 1
      },
      {
        "title": "Select applicable tax accounts",
        "text": "Review the Department of Revenue registration page for the taxes associated with your sales, payroll and other activities. It directs taxpayers to Taxpayer Access Point and identifies circumstances requiring further documentation.",
        "source": 2
      },
      {
        "title": "Prepare to hire",
        "text": "Before starting payroll, check unemployment registration with the Department of Employment Security. Confirm workers’ compensation separately with the Mississippi Workers’ Compensation Commission.",
        "source": 3
      },
      {
        "title": "Check local operating permission",
        "text": "Contact the city or town where you plan to operate about its licenses and permits. Ask the county about requirements for locations outside municipal limits.",
        "source": 4
      }
    ],
    "limits": "Confirm the filing for your entity type, current fees, employer coverage and local permits with the responsible offices before proceeding.",
    "date": "2026-11-30"
  },
  "AZ": {
    "sources": [
      {
        "title": "Arizona Corporation Commission startup steps",
        "url": "https://www.azcc.gov/corporations/10-steps-to-starting-a-business-in-arizona"
      },
      {
        "title": "Corporation Commission business FAQs",
        "url": "https://www.azcc.gov/faqs"
      },
      {
        "title": "Arizona Commerce Authority employer checklist",
        "url": "https://www.azcommerce.com/small-business/checklist-items/having-employees-and-job-training-programs/having-full-time-or-part-time-employees/"
      }
    ],
    "sections": [
      {
        "title": "Choose a structure and check the name",
        "text": "For an Arizona corporation or LLC, use the Corporation Commission’s entity-name check and filing guidance. Its startup sequence distinguishes entity formation from a trade name and points to the agencies responsible for each.",
        "source": 0
      },
      {
        "title": "Appoint a statutory agent and plan for later filings",
        "text": "Arizona uses the term statutory agent. Review who qualifies, how the agent accepts and how to update the address. The Commission distinguishes corporate annual reports from LLC filings. Check your entity record for the applicable next step.",
        "source": 1
      },
      {
        "title": "Check tax and local licensing",
        "text": "Review transaction privilege tax licensing with the Department of Revenue if your activities may be taxable. Ask the city or county about local operating permits and check specialty licenses for your occupation.",
        "source": 0
      },
      {
        "title": "Review employer accounts and insurance",
        "text": "Use the employer checklist to locate state withholding, unemployment insurance and workers’ compensation guidance. Check the rules for your intended workforce before the first employee begins work.",
        "source": 2
      }
    ],
    "limits": "Confirm the filing for your entity type, current fees, employer coverage and local permits with the responsible offices before proceeding.",
    "date": "2026-11-30"
  },
  "NV": {
    "sources": [
      {
        "title": "Nevada Secretary of State business services",
        "url": "https://nvsos.gov/sos/businesses"
      },
      {
        "title": "Nevada Department of Business and Industry startup guide",
        "url": "https://www.business.nv.gov/contentassets/06d4f7dc29c74c828551d4287de0dbf5/final---sept-2026-startup-guide-v1.pdf"
      },
      {
        "title": "Nevada Department of Taxation registration",
        "url": "https://tax.nv.gov/file-pay-taxes/"
      },
      {
        "title": "Nevada Employment Security Division employer handbook",
        "url": "https://ui.nv.gov/ESSHTML/Handbook/Employer_Handbook%28Published%29.pdf"
      }
    ],
    "sections": [
      {
        "title": "Choose the entity and filing route",
        "text": "Use the Secretary of State’s Business Hub to build a checklist. Follow its current ORION portal link for business filings, the state business license or applicable exemption, and initial or annual lists. Check the proposed name and agent instructions for the selected filing.",
        "source": 0
      },
      {
        "title": "Check state and local licenses",
        "text": "Use the licensing section and county map to identify which offices cover your operating addresses. A city or county can have its own licensing process in addition to the state business license.",
        "source": 1
      },
      {
        "title": "Set up applicable tax accounts",
        "text": "Review the Department of Taxation’s My Nevada Tax registration guidance. Identify your sales, payroll and other activities before selecting accounts. Keep tax registration and Secretary of State filing confirmations together.",
        "source": 2
      },
      {
        "title": "Review unemployment registration",
        "text": "If you will employ workers, consult the employer handbook for the circumstances that trigger registration with the Employment Security Division. Check workers’ compensation guidance through the state startup guide as a separate hiring step.",
        "source": 3
      }
    ],
    "limits": "Confirm the filing for your entity type, current fees, employer coverage and local permits with the responsible offices before proceeding.",
    "date": "2026-11-30"
  },
  "UT": {
    "sources": [
      {
        "title": "Utah Division of Corporations and Commercial Code",
        "url": "https://corporations.utah.gov/"
      },
      {
        "title": "Utah State Tax Commission sales tax guidance",
        "url": "https://tax.utah.gov/business/sales-tax/sales-use-tax-faq/"
      },
      {
        "title": "Utah Department of Workforce Services employer handbook",
        "url": "https://jobs.utah.gov/ui/employer/public/handbook/EmployerHandbookFAQs.aspx"
      },
      {
        "title": "Utah Labor Commission employer coverage guide",
        "url": "https://laborcommission.utah.gov/divisions/industrial-accidents/employers/employers-guide-to-workers-compensation/"
      }
    ],
    "sections": [
      {
        "title": "Search and register the business",
        "text": "Use Business Entity Search to review the proposed name. Select Form a New Business and the filing for the planned structure, such as an LLC, corporation or DBA. Check the selected form’s agent and address instructions.",
        "source": 0
      },
      {
        "title": "Keep the registration current",
        "text": "Use Renew a Business to review annual report or renewal instructions for an existing registration. Use the separate update service when addresses, principals or other registration details change.",
        "source": 0
      },
      {
        "title": "Determine sales tax registration",
        "text": "Review the State Tax Commission’s sales and use tax guidance for your products or services. Where a sales tax account is required, the Commission directs applicants to Taxpayer Access Point and the TC-69 registration process.",
        "source": 1
      },
      {
        "title": "Check employer registration",
        "text": "Review Workforce Services guidance on employer registration, unemployment reporting and new-hire reporting before payroll begins.",
        "source": 2
      },
      {
        "title": "Arrange coverage and local permissions",
        "text": "Use the Labor Commission guide to assess workers’ compensation coverage. Separately contact the licensing and zoning office for your business location and the regulator for your occupation.",
        "source": 3
      }
    ],
    "limits": "Confirm the filing for your entity type, current fees, employer coverage and local permits with the responsible offices before proceeding.",
    "date": "2026-11-30"
  },
  "WY": {
    "sources": [
      {
        "title": "Wyoming Business Center entity search",
        "url": "https://wyobiz.wyo.gov/Business/filingSearch.aspx"
      },
      {
        "title": "Secretary of State post-filing guide",
        "url": "https://sos.wyo.gov/Forms/WyoBiz/What%27s_Next.pdf"
      },
      {
        "title": "Wyoming Department of Workforce Services new employers",
        "url": "https://dws.wyo.gov/dws-division/workers-compensation/employers/new-employers/"
      },
      {
        "title": "Wyoming Business Council business FAQs",
        "url": "https://wyomingbusiness.org/frequently-asked-questions/"
      }
    ],
    "sections": [
      {
        "title": "Check names and business filing options",
        "text": "Use the Secretary of State Business Center to search by filing name and read the database tips on checking availability. Use Start a Business or Forms there to select the right domestic or foreign filing. Review the registered-agent options before completing it.",
        "source": 0
      },
      {
        "title": "Calendar the annual report",
        "text": "For an active entity subject to annual reporting, use its original filing month to determine the due date. The Secretary of State’s post-filing guide explains the anniversary rule and the email address used for notices.",
        "source": 1
      },
      {
        "title": "Register with Workforce Services",
        "text": "Review the joint business registration for unemployment insurance and workers’ compensation. Provide workforce and activity details so the agency can determine coverage. Out-of-state employers should also review the additional questionnaire.",
        "source": 2
      },
      {
        "title": "Check licenses, tax and location",
        "text": "Use the Business Council’s licensing and sales tax guidance to identify the issuing authority for your activity. Check zoning and permit requirements with the municipality or county for the proposed site.",
        "source": 3
      }
    ],
    "limits": "Confirm the filing for your entity type, current fees, employer coverage and local permits with the responsible offices before proceeding.",
    "date": "2026-11-30"
  },
  "CA": {
    "sources": [
      {
        "title": "California Secretary of State starting checklist",
        "url": "https://bpd.cdn.sos.ca.gov/bizfile/bizfile-checklist.pdf"
      },
      {
        "title": "Secretary of State business records",
        "url": "https://www.sos.ca.gov/business-programs/business-entities/information-requests"
      },
      {
        "title": "Employment Development Department employer registration",
        "url": "https://edd.ca.gov/en/payroll_taxes/step-1-register-as-an-employer/"
      }
    ],
    "sections": [
      {
        "title": "Choose an entity and check local filings",
        "text": "Review the California Secretary of State checklist for the filing that matches your structure. Check separately whether a fictitious business name filing is needed and whether the proposed site complies with local zoning and permit requirements.",
        "source": 0
      },
      {
        "title": "Look up the entity and ongoing filings",
        "text": "Use the Secretary of State Business Search to review entity records, including the agent for service of process and available filing information. After registration, check the Statement of Information due date for the entity and keep its service address current.",
        "source": 1
      },
      {
        "title": "Identify relevant California taxes and licenses",
        "text": "Use the checklist’s tax agency references to distinguish income or franchise tax, sales-related registration and payroll accounts. Confirm occupation-specific approvals with the regulator and operating permits with the city or county.",
        "source": 0
      },
      {
        "title": "Check the employer registration trigger",
        "text": "California’s Employment Development Department distinguishes business payroll from household employment when determining when registration becomes due. Use the agency’s wage and timing guidance before the first payroll and verify workers’ compensation coverage separately.",
        "source": 2
      }
    ],
    "limits": "Confirm the filing for your entity type, current fees, employer coverage and local permits with the responsible offices before proceeding.",
    "date": "2026-11-30"
  },
  "OR": {
    "sources": [
      {
        "title": "Oregon Secretary of State starting a business",
        "url": "https://sos.oregon.gov/business/information-center/Pages/starting-business.aspx"
      },
      {
        "title": "Corporation Division registered agents",
        "url": "https://sos.oregon.gov/business/Pages/registered-agents-service-of-process.aspx"
      }
    ],
    "sections": [
      {
        "title": "Select a structure and register the name",
        "text": "Review the Corporation Division guide to distinguish forming an entity from registering an assumed business name. Check the proposed name with the state before filing. Use the steps for the selected business structure.",
        "source": 0
      },
      {
        "title": "Check the registered office",
        "text": "Review who can act as registered agent and what qualifies as a registered office. The state makes agent and office information part of the public business record. Select an address suitable for receipt of official documents.",
        "source": 1
      },
      {
        "title": "Prepare for taxes, licensing and hiring",
        "text": "Use the tax and licensing steps in the state guide and check city or county permits for the worksite. For a first hire, open the Oregon Employer’s Guide linked from Step 8 and review payroll registration, unemployment and workers’ compensation.",
        "source": 0
      },
      {
        "title": "Track entity and name renewals",
        "text": "Use the state guide’s renewal instructions for the type of registration you hold. An assumed business name and a registered business entity follow different renewal schedules.",
        "source": 0
      }
    ],
    "limits": "Confirm the filing for your entity type, current fees, employer coverage and local permits with the responsible offices before proceeding.",
    "date": "2026-11-30"
  },
  "WA": {
    "sources": [
      {
        "title": "Washington Small Business Guide",
        "url": "https://www.business.wa.gov/site/alias__business/876/Small-Business-Guide--Start.aspx"
      },
      {
        "title": "Washington Secretary of State registered agents",
        "url": "https://www.sos.wa.gov/corporations-charities/business-entities/maintain-business-compliance/registered-agents"
      }
    ],
    "sections": [
      {
        "title": "Select the filing sequence",
        "text": "The state guide distinguishes Secretary of State registration for LLCs and corporations from the Business License Application. Identify the structure first and use the application steps for that structure. Review trade names and local endorsements for each operating location.",
        "source": 0
      },
      {
        "title": "Maintain the registered agent record",
        "text": "Consult the Secretary of State before choosing or changing a registered agent. Use its Corporations and Charities Filing System to review options for updating the record during or outside the annual report filing window.",
        "source": 1
      },
      {
        "title": "Connect licensing, taxes and payroll",
        "text": "Use the Department of Revenue licensing guidance linked in the state guide. When you indicate on the Business License Application that you will hire employees, information is forwarded to Employment Security and Labor & Industries for unemployment tax and workers’ compensation accounts. Follow up with each agency to verify account setup.",
        "source": 0
      }
    ],
    "limits": "Confirm the filing for your entity type, current fees, employer coverage and local permits with the responsible offices before proceeding.",
    "date": "2026-11-30"
  },
  "ID": {
    "sources": [
      {
        "title": "Idaho business registration guide",
        "url": "https://business.idaho.gov/register-a-business/"
      },
      {
        "title": "Idaho Secretary of State business resources",
        "url": "https://sos.idaho.gov/business-resources/"
      }
    ],
    "sections": [
      {
        "title": "Determine which name filing applies",
        "text": "The state guide distinguishes sole proprietors using their full personal name from businesses that need to register a name or entity. Check its naming examples, choose a structure and follow the Secretary of State filing instructions.",
        "source": 0
      },
      {
        "title": "Use SOSBiz for entity records",
        "text": "Search names and review the filing options in SOSBiz. The Secretary of State explains registered agents and links to annual reporting for applicable entities. Keep the agent and mailing information current.",
        "source": 1
      },
      {
        "title": "Check combined registration and local licenses",
        "text": "After the applicable entity filing, review Idaho Business Registration System instructions if you hire workers, sell at retail or provide lodging. The registration routes information to tax, labor and industrial agencies. Ask the city clerk about local licensing and home occupation permits.",
        "source": 0
      }
    ],
    "limits": "Confirm the filing for your entity type, current fees, employer coverage and local permits with the responsible offices before proceeding.",
    "date": "2026-11-30"
  },
  "MT": {
    "sources": [
      {
        "title": "Montana Department of Commerce startup checklist",
        "url": "https://commerce.mt.gov/Business/Programs-and-Services/Small-Business-Development-Center/services/Business-Start-Up-Checklist"
      },
      {
        "title": "Montana Secretary of State business search",
        "url": "https://biz.sosmt.gov/search/business/query/"
      }
    ],
    "sections": [
      {
        "title": "Identify the name and organizational filing",
        "text": "Use the Department of Commerce checklist to find the Secretary of State’s name search, assumed-name registration and entity filings. Select the filing for the business structure and review its registered-agent instructions.",
        "source": 0
      },
      {
        "title": "Maintain the business record",
        "text": "Search by name or filing number and open the correct entity record. Use View Filings to inspect documents, File Annual Report when applicable, and Filing Actions for amendments.",
        "source": 1
      },
      {
        "title": "Review tax accounts and occupation licenses",
        "text": "Follow the checklist to the Department of Revenue Taxpayer Access Point and to the licensing authority for your line of work. Check local zoning or business permits before leasing a site.",
        "source": 0
      },
      {
        "title": "Prepare to hire",
        "text": "Use the employee sections to review withholding with Revenue and employment requirements with Labor and Industry. Check unemployment registration and workers’ compensation for the people you plan to hire.",
        "source": 0
      }
    ],
    "limits": "Confirm the filing for your entity type, current fees, employer coverage and local permits with the responsible offices before proceeding.",
    "date": "2026-11-30"
  },
  "AK": {
    "sources": [
      {
        "title": "Alaska Division of Corporations business licensing FAQs",
        "url": "https://www.commerce.alaska.gov/web/cbpl/BusinessLicensing/BusinessLicensingFAQs"
      },
      {
        "title": "Alaska Corporations Section biennial reports",
        "url": "https://www.commerce.alaska.gov/web/cbpl/Corporations/BiennialReportsFAQs"
      },
      {
        "title": "Alaska Department of Labor employer coverage guidance",
        "url": "https://labor.alaska.gov/wc/er-profit.html"
      }
    ],
    "sections": [
      {
        "title": "Confirm the entity and business license sequence",
        "text": "The division distinguishes entity registration, professional licensing and business licensing. Determine whether your entity needs an Alaska Entity Number and whether your line of work requires a professional license before applying for the business license. Check the listed exceptions for your circumstances.",
        "source": 0
      },
      {
        "title": "Check entity details and agent updates",
        "text": "Use Search Corporations Database to look up the entity and find its next biennial report date. Review whether an initial report is due. Registered-agent changes use the Statement of Change for the entity type.",
        "source": 1
      },
      {
        "title": "Review insurance before employees start",
        "text": "Use the state’s employer coverage guidance to check workers’ compensation and treatment of owners or officers. Ask Labor about unemployment registration separately.",
        "source": 2
      },
      {
        "title": "Check activities and local requirements",
        "text": "Review whether an endorsement is required for the activities on your license. Ask the city or borough about local taxes, zoning and permits at your location. Verify state tax accounts with the Department of Revenue before operating.",
        "source": 0
      }
    ],
    "limits": "Confirm the filing for your entity type, current fees, employer coverage and local permits with the responsible offices before proceeding.",
    "date": "2026-11-30"
  },
  "HI": {
    "sources": [
      {
        "title": "Hawaii Business Registration Division",
        "url": "https://www.cca.hawaii.gov/breg/"
      },
      {
        "title": "Hawaii Business Registration Division FAQs",
        "url": "https://cca.hawaii.gov/breg/faqs/"
      },
      {
        "title": "Hawaii Department of Taxation general excise tax",
        "url": "https://tax.hawaii.gov/get/"
      },
      {
        "title": "Hawaii unemployment insurance employer FAQs",
        "url": "https://labor.hawaii.gov/ui/906-2/"
      },
      {
        "title": "Hawaii government startup guide",
        "url": "https://portal.ehawaii.gov/business/starting-a-business/"
      }
    ],
    "sections": [
      {
        "title": "Search the name and select the filing",
        "text": "Use the Business Registration Division’s search to review existing entity names and follow its registration link to Hawaii Business Express. Choose the filing for the business structure and verify the registered-agent instructions on that form.",
        "source": 0
      },
      {
        "title": "Track the annual filing",
        "text": "Use the state’s FAQs to determine whether registration applies to your structure. For a registered entity that files annual reports, the quarter of registration determines the reporting window. Check the entity status and calendar its next filing.",
        "source": 1
      },
      {
        "title": "Check general excise tax registration",
        "text": "Hawaii’s general excise tax applies to business activity and is assessed on the business. Review the Department of Taxation guidance for the activities, locations and trade names you will use. Ask about any exemption before relying on it.",
        "source": 2
      },
      {
        "title": "Prepare for employees",
        "text": "Review employer registration and quarterly unemployment reporting with the Department of Labor and Industrial Relations. Ask separately about workers’ compensation and other employer insurance programs.",
        "source": 3
      },
      {
        "title": "Review permits and the operating location",
        "text": "Use the state startup guide to identify relevant registration and licensing services. Contact the county planning or licensing office about the proposed site and verify occupational licensing with the appropriate division.",
        "source": 4
      }
    ],
    "limits": "Confirm the filing for your entity type, current fees, employer coverage and local permits with the responsible offices before proceeding.",
    "date": "2026-11-30"
  },
  "ND": {
    "sources": [
      {
        "title": "Secretary of State: Start a Business",
        "url": "https://www.sos.nd.gov/business/business-services/start-business"
      },
      {
        "title": "Tax Commissioner: Starting a New Business",
        "url": "https://www.tax.nd.gov/starting-new-business"
      }
    ],
    "sections": [
      {
        "source": 0,
        "title": "Use FirstStop for the name and filing",
        "text": "Choose a structure before selecting a filing. North Dakota offers a name reservation through FirstStop if you are still preparing. The reservation alone does not authorize you to use the name. Review the state registration instructions and the agent information on your entity’s form."
      },
      {
        "source": 1,
        "title": "Match tax accounts to your activity",
        "text": "Review the Tax Commissioner’s list by activity. A contractor, retailer and alcohol wholesaler can need different registrations. Check the licensing authority for your trade and the city or county for your operating location."
      },
      {
        "source": 1,
        "title": "Before the first payroll",
        "text": "Review the state withholding account instructions. Follow the referrals to Job Service North Dakota for unemployment and Workforce Safety and Insurance for workers’ compensation. Keep the account confirmations with your payroll records."
      }
    ],
    "limits": "Confirm current filing instructions, reporting dates, licensing and employment obligations with the agencies responsible for your entity, activity and location.",
    "date": "2026-11-30"
  },
  "SD": {
    "sources": [
      {
        "title": "Secretary of State: Business Entity Registration",
        "url": "https://sdsos.gov/Business-Services/corporations/default.aspx"
      },
      {
        "title": "Department of Revenue: Business Taxes",
        "url": "https://dor.sd.gov/businesses/taxes"
      },
      {
        "title": "Labor and Regulation: Reemployment Assistance Tax",
        "url": "https://dlr.sd.gov/ra/businesses/faq.aspx"
      }
    ],
    "sections": [
      {
        "source": 0,
        "title": "Identify the entity filing",
        "text": "Use the Secretary of State’s business services for the entity search, formation documents and registered-agent information. If you formed the business elsewhere, check the foreign registration process. Look up the annual report for your entity before making a filing calendar."
      },
      {
        "source": 1,
        "title": "Select the correct tax program",
        "text": "Compare your activities with the Revenue Department’s business tax categories. Sales and use tax and contractors’ excise tax are distinct programs. Take the description of the work and its location to Revenue before selecting an account."
      },
      {
        "source": 2,
        "title": "Check reemployment assistance",
        "text": "South Dakota calls its unemployment program Reemployment Assistance. Ask Labor and Regulation whether you are liable for employer contributions and how to report wages. The same department lists new-hire reporting and workers’ compensation resources."
      }
    ],
    "limits": "Confirm current filing instructions, reporting dates, licensing and employment obligations with the agencies responsible for your entity, activity and location.",
    "date": "2026-11-30"
  },
  "MN": {
    "sources": [
      {
        "title": "Secretary of State: How to Start a Business in Minnesota",
        "url": "https://www.sos.mn.gov/business-liens/start-a-business/how-to-start-a-business-in-minnesota/"
      },
      {
        "title": "Department of Revenue: Starting a Business",
        "url": "https://www.revenue.state.mn.us/starting-business"
      },
      {
        "title": "DEED: Checklist for Hiring an Employee",
        "url": "https://mn.gov/deed/assets/checklist-for-hiring-an-employee_tcm1045-326702.pdf"
      }
    ],
    "sections": [
      {
        "source": 0,
        "title": "Search the name and select the filing",
        "text": "The Secretary of State provides a name-availability check and filing instructions by business structure. Use the matching registration form and review its registered-office and agent fields. Confirm the renewal requirements for that structure when you receive the business record."
      },
      {
        "source": 1,
        "title": "Check the Minnesota tax ID and licenses",
        "text": "Determine which state tax accounts your activities need. The Revenue starting-business page directs owners to Minnesota tax ID registration and to state business resources for permits. Ask the municipality about operating at your proposed address."
      },
      {
        "source": 2,
        "title": "Prepare to hire",
        "text": "Use the state hiring checklist to review Minnesota withholding, unemployment insurance and workers’ compensation coverage. Keep registration details and any explanation of an exemption alongside your payroll setup."
      }
    ],
    "limits": "Confirm current filing instructions, reporting dates, licensing and employment obligations with the agencies responsible for your entity, activity and location.",
    "date": "2026-11-30"
  },
  "WI": {
    "sources": [
      {
        "title": "Wisconsin One Stop Business Portal",
        "url": "https://onestop.wi.gov/OpenMyBusiness"
      },
      {
        "title": "Department of Revenue: Starting a Business",
        "url": "https://www.revenue.wi.gov/Pages/Businesses/New-Business-home.aspx"
      }
    ],
    "sections": [
      {
        "source": 0,
        "title": "Check One Stop eligibility",
        "text": "Wisconsin One Stop supports specified domestic LLC and corporation filings. Select the entity type and review eligibility before starting. Gather the business name, registered agent’s contact information and registered office address. Track the filing decision in the portal."
      },
      {
        "source": 1,
        "title": "Choose the right tax registration route",
        "text": "Revenue directs some applicants, including businesses already registered directly with Financial Institutions, to register directly with Revenue. Check its list before choosing One Stop or opening a second application. Identify permits by the products or services you will offer."
      },
      {
        "source": 0,
        "title": "Complete the employer assessment",
        "text": "The One Stop workflow includes an unemployment insurance assessment for Workforce Development. Before hiring, confirm whether payroll withholding and workers’ compensation apply. Ask Financial Institutions about continuing entity filings and check your local office for location-specific permits."
      }
    ],
    "limits": "Confirm current filing instructions, reporting dates, licensing and employment obligations with the agencies responsible for your entity, activity and location.",
    "date": "2026-11-30"
  },
  "IL": {
    "sources": [
      {
        "title": "Department of Commerce: Step by Step Guide",
        "url": "https://dceo.illinois.gov/smallbizassistance/beginhere/stepbystepguide.html"
      },
      {
        "title": "Department of Revenue: Business Registration",
        "url": "https://tax.illinois.gov/businesses/registration.html"
      },
      {
        "title": "Secretary of State: LLC Annual Report",
        "url": "https://www.ilsos.gov/departments/business-services/annual-reports/llc-instructions.html"
      }
    ],
    "sections": [
      {
        "source": 0,
        "title": "Separate the business structure from its name",
        "text": "For a sole proprietor or general partnership using a name different from the owners’ full legal names, Illinois directs assumed-name registration to the local county clerk. An LLC or corporation follows the Secretary of State entity process. Check the applicable name and registered-agent instructions before filing."
      },
      {
        "source": 1,
        "title": "Register tax activities",
        "text": "Use MyTax Illinois and Form REG-1 to register for applicable tax accounts. Review sales and employee withholding obligations before starting the activity. Keep the registration confirmation and update the account if ownership, location or tax responsibilities change."
      },
      {
        "source": 0,
        "title": "Prepare for employees and permits",
        "text": "Use the state startup guide to identify unemployment insurance and workers’ compensation contacts. Check occupational licensing and your municipality’s zoning or license requirements for the site where you will work."
      },
      {
        "source": 2,
        "title": "Maintain an Illinois LLC",
        "text": "Use the Secretary of State’s LLC annual report instructions to confirm eligibility to file online and the applicable filing window. Check how to update your agent and registered office if either changes."
      }
    ],
    "limits": "Confirm current filing instructions, reporting dates, licensing and employment obligations with the agencies responsible for your entity, activity and location.",
    "date": "2026-11-30"
  },
  "MI": {
    "sources": [
      {
        "title": "LARA: Michigan Business Roadmap",
        "url": "https://www.michigan.gov/lara/bureau-list/cscl/corps/michigan-business-roadmap"
      },
      {
        "title": "Unemployment Insurance Agency: Register Your Business",
        "url": "https://www.michigan.gov/leo/bureaus-agencies/uia/tools/employer-help-center/register-your-business"
      },
      {
        "title": "LARA: Resident Agent and Registered Office",
        "url": "https://www.michigan.gov/lara/bureau-list/cscl/corps/limited-liability-co/filing/resident-agent-and-registered-office"
      },
      {
        "title": "LARA: Annual Reports and Annual Statements",
        "url": "https://www.michigan.gov/lara/bureau-list/cscl/corps/michigan-business-roadmap/annual-reports-and-annual-statements"
      },
      {
        "title": "Treasury: New Business Registration",
        "url": "https://www.michigan.gov/en/taxes/business-taxes/new-biz"
      }
    ],
    "sections": [
      {
        "source": 0,
        "title": "Identify the filing authority",
        "text": "Use the Michigan Business Roadmap to select the formation path for your structure and look up an existing entity. Check where an assumed name must be recorded and whether your occupation or operating location requires a license."
      },
      {
        "source": 2,
        "title": "Name a resident agent for an LLC",
        "text": "Michigan uses the term resident agent. Check the state’s eligibility and registered-office requirements before completing the LLC filing, then keep the agent and address current so official notices can reach the business."
      },
      {
        "source": 4,
        "title": "Set up Michigan tax accounts",
        "text": "Use Treasury’s new business registration instructions to decide which business taxes apply to your sales and payroll. Keep the confirmation and record the account’s filing instructions."
      },
      {
        "source": 1,
        "title": "Register for unemployment insurance",
        "text": "Use the Unemployment Insurance Agency’s employer registration guidance to establish whether you need an account. Consult the state Workers’ Disability Compensation Agency on coverage for your workforce."
      },
      {
        "source": 3,
        "title": "Check the annual filing type",
        "text": "LARA distinguishes annual reports from annual statements. Select the entry for your entity type to confirm what must be filed and when."
      }
    ],
    "limits": "Confirm current filing instructions, reporting dates, licensing and employment obligations with the agencies responsible for your entity, activity and location.",
    "date": "2026-11-30"
  },
  "IN": {
    "sources": [
      {
        "title": "Indiana Business Owner’s Guide",
        "url": "https://www.in.gov/core/business_guide.html"
      },
      {
        "title": "Department of Revenue: Register a Business",
        "url": "https://www.in.gov/dor/i-am-a/business-corp/business-education/register-business/"
      }
    ],
    "sections": [
      {
        "source": 0,
        "title": "Choose a structure and filing office",
        "text": "Use the Business Owner’s Guide to compare a sole proprietorship with an LLC or corporation. Follow the structure-specific instructions for formation, business-name filings and registered-agent information. Verify the business entity report schedule with the Secretary of State."
      },
      {
        "source": 1,
        "title": "Prepare the BT-1 information",
        "text": "Indiana Revenue uses INBiz for business tax registration. Read the BT-1 checklist before starting so you can identify the locations and activities that need accounts. Keep the resulting tax registrations separate from the entity formation confirmation."
      },
      {
        "source": 0,
        "title": "Check the operating and hiring requirements",
        "text": "Use the guide’s licensing and employment sections for your activity. Confirm unemployment insurance with Workforce Development, workers’ compensation coverage with the Workers’ Compensation Board and local approvals with the municipality where you operate."
      }
    ],
    "limits": "Confirm current filing instructions, reporting dates, licensing and employment obligations with the agencies responsible for your entity, activity and location.",
    "date": "2026-11-30"
  },
  "OH": {
    "sources": [
      {
        "title": "Secretary of State: Starting a Business in Ohio",
        "url": "https://www.ohiosos.gov/business/ohio-business-roadmap/starting-a-business"
      },
      {
        "title": "Department of Taxation: Small Business Resource Hub",
        "url": "https://tax.ohio.gov/business/small-business-resources"
      }
    ],
    "sections": [
      {
        "source": 0,
        "title": "Choose the applicable Ohio filing",
        "text": "Open the Secretary of State’s guide for your structure. Use the business filing service to check the proposed name and filing. If a statutory agent is required, review the appointment instructions and keep the agent’s address current."
      },
      {
        "source": 1,
        "title": "Identify state tax accounts",
        "text": "Use the Department of Taxation resource hub to identify accounts for your activity. Describe what you sell, where you sell it and where your employees work when asking about vendor registration or withholding."
      },
      {
        "source": 0,
        "title": "Before employing workers or opening a site",
        "text": "The state roadmap points employers to the Bureau of Workers’ Compensation and to Job and Family Services for unemployment compensation. Check applicable professional permits and ask the county and municipality about local requirements. Review the roadmap’s ongoing unclaimed-funds reporting guidance."
      }
    ],
    "limits": "Confirm current filing instructions, reporting dates, licensing and employment obligations with the agencies responsible for your entity, activity and location.",
    "date": "2026-11-30"
  },
  "AL": {
    "sources": [
      {
        "title": "Secretary of State: LLC Formation and Registration",
        "url": "https://www.sos.alabama.gov/business-entities/llcs"
      },
      {
        "title": "Department of Revenue: Register an Entity",
        "url": "https://www.revenue.alabama.gov/entity-registration/register-a-business/"
      },
      {
        "title": "Alabama Department of Workforce: Workers’ Compensation",
        "url": "https://workforce.alabama.gov/divisions/workers-compensation/"
      },
      {
        "title": "Alabama Unemployment Compensation",
        "url": "https://adol.alabama.gov/divisions/unemployment-compensation/"
      }
    ],
    "sections": [
      {
        "source": 0,
        "title": "Reserve the LLC name before formation",
        "text": "The Alabama Secretary of State directs a domestic LLC to obtain a name reservation certificate before filing its Certificate of Formation. An LLC formed elsewhere has a separate Application for Registration. Check the current form for registered-agent and office details."
      },
      {
        "source": 1,
        "title": "Prepare the state tax registration",
        "text": "Revenue lists the information needed by applicant type. Gather the legal name, operating location, activities and opening date, then follow the applicable registration instructions. Ask Revenue and the local licensing office about licenses for the work you will perform."
      },
      {
        "source": 3,
        "title": "Check unemployment obligations",
        "text": "Use the state unemployment compensation office to confirm employer liability, when to register and how to report wages. Keep its account decisions with your payroll records."
      },
      {
        "source": 2,
        "title": "Check workers’ compensation separately",
        "text": "Review the state workers’ compensation program and ask which coverage rules apply to your industry and workforce before hiring. Verify current reporting or renewal duties with the office responsible for each registration."
      }
    ],
    "limits": "Confirm current filing instructions, reporting dates, licensing and employment obligations with the agencies responsible for your entity, activity and location.",
    "date": "2026-11-30"
  },
  "GA": {
    "sources": [
      {
        "title": "Georgia.gov: Starting a Business Guide",
        "url": "https://georgia.gov/starting-business-guide"
      },
      {
        "title": "Department of Revenue: Register a New Business in Georgia",
        "url": "https://dor.georgia.gov/taxes/register-new-business-georgia"
      }
    ],
    "sections": [
      {
        "source": 0,
        "title": "Choose the filing path",
        "text": "Georgia distinguishes sole proprietorships from LLCs, limited partnerships and corporations in its registration guide. Search the proposed business name and check whether a county trade-name filing applies. Name reservation is an option while preparing an entity filing."
      },
      {
        "source": 0,
        "title": "Prepare the entity and local registrations",
        "text": "Follow the state guide’s Secretary of State registration step for your structure, including agent information when required. Check with the city or county for local business licensing. Record your registration details and confirm your annual registration obligations with the Secretary of State."
      },
      {
        "source": 1,
        "title": "Set up tax and employer accounts",
        "text": "Use Georgia Tax Center to register for the tax types associated with the business. If hiring, check withholding and follow the Revenue referral to the Department of Labor for unemployment insurance. Confirm workers’ compensation coverage separately for your workforce."
      }
    ],
    "limits": "Confirm current filing instructions, reporting dates, licensing and employment obligations with the agencies responsible for your entity, activity and location.",
    "date": "2026-11-30"
  },
  "FL": {
    "sources": [
      {
        "title": "Sunbiz: Search Business Records by Name",
        "url": "https://search.sunbiz.org/Inquiry/CorporationSearch/ByName"
      },
      {
        "title": "Sunbiz: Florida LLC Articles of Organization",
        "url": "https://efile.sunbiz.org/llc_file.html"
      },
      {
        "title": "Department of Revenue: Account Management and Registration",
        "url": "https://www.floridarevenue.com/taxes/eservices/Pages/registration.aspx"
      },
      {
        "title": "Department of Financial Services: Workers’ Compensation Coverage",
        "url": "https://myfloridacfo.com/division/wc/employer/coverage-requirements"
      }
    ],
    "sections": [
      {
        "source": 0,
        "title": "Look up the proposed name",
        "text": "Search Sunbiz for existing Florida entity names. The tool also lets you search by registered agent and document number. Identify any separate fictitious-name, professional licensing or local operating requirements for the name and activity you will use."
      },
      {
        "source": 1,
        "title": "Use the right Florida filing",
        "text": "The Sunbiz Articles of Organization filing is for a Florida LLC. Read the filing instructions and confirm agent details before submitting. For another structure or an entity already organized elsewhere, check the Division of Corporations for the appropriate filing and ongoing annual report instructions."
      },
      {
        "source": 2,
        "title": "Determine the tax registrations",
        "text": "Florida Revenue lists accounts covered by the Business Tax Application, including sales and use tax and reemployment tax. A business selling taxable goods or services must review dealer registration before beginning those sales. If hiring, check the new-hire reporting instructions as well."
      },
      {
        "source": 3,
        "title": "Check workers’ compensation by industry",
        "text": "Florida identifies separate coverage rules for construction, non-construction and agricultural employers. Compare your operations and workforce to the correct category and confirm how owners and exemptions are treated."
      }
    ],
    "limits": "Confirm current filing instructions, reporting dates, licensing and employment obligations with the agencies responsible for your entity, activity and location.",
    "date": "2026-11-30"
  },
  "TN": {
    "sources": [
      {
        "title": "Department of Revenue: Checklist for New Businesses",
        "url": "https://www.tn.gov/content/dam/tn/revenue/documents/misc/newbusiness-checklist.pdf"
      },
      {
        "title": "Department of Revenue: Business Tax Registration and Licensing",
        "url": "https://www.tn.gov/revenue/taxes/business-tax/registration-and-licensing.html.html"
      },
      {
        "title": "Tennessee Employment Security Division",
        "url": "https://www.tn.gov/workforce/divisions/employmentsecurity.html"
      }
    ],
    "sections": [
      {
        "source": 0,
        "title": "Prepare the registration information",
        "text": "The Tennessee checklist starts with the structure, business name, physical and mailing addresses and business start date. Determine whether your structure registers with the Secretary of State, then check its name, registered-agent and continuing filing instructions."
      },
      {
        "source": 1,
        "title": "Determine the business license for each location",
        "text": "Tennessee’s business tax guidance distinguishes minimal activity and standard business licenses. Review the rules for your location, receipts and activity, then contact the relevant county or municipal clerk about licensing. Tax registration through TNTAP and local licensing are separate steps."
      },
      {
        "source": 0,
        "title": "Identify taxes and filing dates",
        "text": "Use Revenue’s checklist to consider sales and use, business, franchise and excise taxes and to check any applicable exemptions. Save the filing schedule for each account you actually open."
      },
      {
        "source": 2,
        "title": "Prepare for payroll",
        "text": "Contact the Employment Security Division’s employer accounts team about unemployment insurance registration before setting up payroll. Ask the state labor department separately about workers’ compensation coverage for the people you plan to hire."
      }
    ],
    "limits": "Confirm current filing instructions, reporting dates, licensing and employment obligations with the agencies responsible for your entity, activity and location.",
    "date": "2026-11-30"
  },
  "KY": {
    "sources": [
      {
        "title": "Kentucky One Stop: Start My Business",
        "url": "https://onestop.ky.gov/start/pages/default.aspx"
      }
    ],
    "sections": [
      {
        "source": 0,
        "title": "Choose a structure and register",
        "text": "Kentucky One Stop connects the Secretary of State and Department of Revenue registration steps. Start with the business name and structure, then check the required form and agent information. Record which agencies have accepted the business and which tax accounts you still need."
      },
      {
        "source": 0,
        "title": "Check the location and regulated activity",
        "text": "Use the operational and professional licensing links for the work you plan to do. Contact both the city and county about local business licensing or occupational license tax. Keep each applicable renewal and tax deadline with the office that issued it."
      },
      {
        "source": 0,
        "title": "Plan for hiring",
        "text": "One Stop directs employers to unemployment insurance registration and workers’ compensation guidance. Check how to obtain any required coverage before the first employee begins work."
      }
    ],
    "limits": "Confirm current filing instructions, reporting dates, licensing and employment obligations with the agencies responsible for your entity, activity and location.",
    "date": "2026-11-30"
  },
  "NC": {
    "sources": [
      {
        "title": "North Carolina: Start My Business",
        "url": "https://www.nc.gov/working/business-nc/start-my-business"
      },
      {
        "title": "Department of Revenue: Prepare to Register Your Business",
        "url": "https://www.ncdor.gov/taxes-forms/business-registration/prepare-register-your-business"
      }
    ],
    "sections": [
      {
        "source": 0,
        "title": "Check the business structure and name",
        "text": "Follow the state startup guide to choose a structure and confirm business name availability. Use the relevant registration authority for an entity or assumed name. Review registered-agent details and the annual reporting instructions for the structure you select."
      },
      {
        "source": 0,
        "title": "Identify licenses and hiring obligations",
        "text": "Use the guide’s license and permit resources for the work you plan to do and confirm local requirements with the city or county. Its employer section links to unemployment insurance and the Industrial Commission’s workers’ compensation guidance."
      },
      {
        "source": 1,
        "title": "Gather the information for NC-BR",
        "text": "Revenue’s NC-BR instructions cover specified withholding, sales and use, and vehicle lease or subscription tax accounts. Gather the legal and trade names, ownership details and relevant identification numbers. Other taxes may require a different registration path."
      }
    ],
    "limits": "Confirm current filing instructions, reporting dates, licensing and employment obligations with the agencies responsible for your entity, activity and location.",
    "date": "2026-11-30"
  },
  "SC": {
    "sources": [
      {
        "title": "South Carolina Business One Stop: New Business",
        "url": "https://www.scbos.sc.gov/my-business/new-business"
      },
      {
        "title": "Department of Revenue: Apply for a Business Tax Account",
        "url": "https://dor.sc.gov/businesses/apply-business-tax-account"
      }
    ],
    "sections": [
      {
        "source": 0,
        "title": "Select the entity registration path",
        "text": "South Carolina Business One Stop explains who files with the Secretary of State and how the path differs for a sole proprietor. Check the name against the Secretary’s business records and review the filing instructions for your entity’s agent and address."
      },
      {
        "source": 1,
        "title": "Select the applicable tax accounts",
        "text": "The Department of Revenue directs businesses to its Business Tax Application for eligible accounts. Review the retail license and withholding guidance for your activities, including an employee working in South Carolina for an out-of-state business. Keep your registration and update your account in MyDORWAY when information changes."
      },
      {
        "source": 0,
        "title": "Check operating and employer obligations",
        "text": "Use Business One Stop’s licensing and employer steps to identify local business licenses, unemployment insurance and workers’ compensation contacts. Check ongoing obligations for your legal structure through its Business Compliance section."
      }
    ],
    "limits": "Confirm current filing instructions, reporting dates, licensing and employment obligations with the agencies responsible for your entity, activity and location.",
    "date": "2026-11-30"
  },
  "VA": {
    "sources": [
      {
        "title": "Virginia SCC - Start a New Business",
        "url": "https://www.scc.virginia.gov/businesses/new-business-resources/"
      },
      {
        "title": "Register a Business in Virginia | Virginia Tax",
        "url": "https://www.tax.virginia.gov/register-business-virginia"
      },
      {
        "title": "How do I register my business now that I have employees? | VEC",
        "url": "https://vec.virginia.gov/FAQs/employer/how-do-i-register-my-business-now-i-have-employees"
      }
    ],
    "sections": [
      {
        "title": "Choose the Virginia filing",
        "text": "The State Corporation Commission walks through business type, name availability and the registered agent before filing. Use its domestic filing route for a new Virginia entity or its foreign registration guidance for an existing out-of-state entity. Check who qualifies to receive legal notices before entering an agent on the filing.",
        "source": 0
      },
      {
        "title": "Open applicable tax accounts",
        "text": "Virginia Tax asks for the start of Virginia business activity and the taxes that apply. Save the account number for each tax type and the instructions that come with it. A retail sales tax registration also produces a sales tax certificate.",
        "source": 1
      },
      {
        "title": "Before hiring",
        "text": "An employer with Virginia employees registers with the Virginia Employment Commission so the commission can determine unemployment tax liability. Its employer registration system also supports wage and tax reporting. Separately confirm workers’ compensation coverage for the planned workforce.",
        "source": 2
      },
      {
        "title": "Plan for licenses and later filings",
        "text": "Use the commission’s state and local resource list to find the regulator for your activities. Ask the city or county about the specific address. Keep the registered agent current and check the commission record for annual fees or reports for your entity type.",
        "source": 0
      }
    ],
    "limits": "Confirm professional licenses, municipal permits, coverage and recurring filing requirements for your own activities.",
    "date": "2026-11-30"
  },
  "WV": {
    "sources": [
      {
        "title": "Start a West Virginia Business | WV Secretary of State",
        "url": "https://sos.wv.gov/start-WV-business"
      },
      {
        "title": "Register Your Business",
        "url": "https://business4.wv.gov/startmybusiness/Pages/Register-Your-Business.aspx"
      },
      {
        "title": "WV Secretary of State Business Startup Wizard",
        "url": "https://apps.wv.gov/sos/bizwiz"
      }
    ],
    "sections": [
      {
        "title": "Choose a name and filing route",
        "text": "Start with the Secretary of State’s structure and name-registration resources. The Business Startup Wizard helps identify tasks based on your answers. A proposed trade name and a new legal entity can call for different filings.",
        "source": 0
      },
      {
        "title": "Register through One Stop",
        "text": "West Virginia’s One Stop Business Portal coordinates the applicable Secretary of State filing, State Tax registration and WorkForce West Virginia registration. Use the state guide’s entity list to determine which agencies need your information.",
        "source": 1
      },
      {
        "title": "Check employer accounts and coverage",
        "text": "WorkForce West Virginia determines unemployment compensation liability after registration. Employers should separately check workers’ compensation coverage, including when buying an existing business with employees.",
        "source": 1
      },
      {
        "title": "Confirm professional and ongoing obligations",
        "text": "For a licensed profession, check with the relevant board about approval before filing. Ask the municipality about local licensing. After registration, use the Secretary of State’s annual report service to confirm whether a report is due for your entity.",
        "source": 2
      }
    ],
    "limits": "Check agent eligibility, municipal rules, and the filing calendar with the Secretary of State and governing licensing office.",
    "date": "2026-11-30"
  },
  "MD": {
    "sources": [
      {
        "title": "Register Your Business - Maryland Business Express",
        "url": "https://businessexpress.maryland.gov/plan/register-your-business"
      },
      {
        "title": "Apply for Maryland Tax Accounts and Insurance - Maryland Business Express",
        "url": "https://businessexpress.maryland.gov/start/taxes-and-insurance"
      },
      {
        "title": "Maintain Good Standing Status - Maryland Business Express",
        "url": "https://businessexpress.maryland.gov/manage/maintain-good-standing-status"
      }
    ],
    "sections": [
      {
        "title": "Prepare the name and resident agent",
        "text": "Maryland Business Express explains which address and name information to gather before registration. Most businesses need a resident agent to accept legal papers. Check the state’s eligible-agent list and choose someone who can receive notices reliably.",
        "source": 0
      },
      {
        "title": "Open the accounts your business needs",
        "text": "The Combined Registration Application covers several Maryland tax accounts. A taxable seller may need sales and use tax registration, while an employer paying wages may need withholding. Check Maryland Business Express for unemployment insurance registration and the insurance guidance relevant to your workforce.",
        "source": 1
      },
      {
        "title": "Maintain good standing",
        "text": "Use Maryland Business Express to check the entity’s standing with the Department of Assessments and Taxation. Review annual reporting and any required personal property return. Keep a copy of the submission and check that the state has accepted it.",
        "source": 2
      },
      {
        "title": "Identify licenses for the location",
        "text": "Follow the licenses and permits guidance from Maryland Business Express, then ask the city or county about the planned premises and activity. Check workers’ compensation requirements before anyone starts work.",
        "source": 1
      }
    ],
    "limits": "Licenses, insurance and reporting depend on the entity, assets, workforce and location.",
    "date": "2026-11-30"
  },
  "DE": {
    "sources": [
      {
        "title": "How to Form a New Business Entity - Division of Corporations - State of Delaware",
        "url": "https://corp.delaware.gov/howtoform/"
      },
      {
        "title": "Delaware One Stop: Opening a Business in Delaware",
        "url": "https://onestop.delaware.gov/Prepare_Open"
      },
      {
        "title": "Delaware One Stop: Register and license your business to operate in Delaware",
        "url": "https://onestop.delaware.gov/Operate_Register"
      }
    ],
    "sections": [
      {
        "title": "Form a Delaware entity",
        "text": "Use the Division of Corporations guide to select the filing for your legal structure and check name availability. A Delaware entity must maintain a registered agent in the state. Confirm the agent’s eligibility and street address before filing.",
        "source": 0
      },
      {
        "title": "Check whether the business operates in Delaware",
        "text": "One Stop explains the connection between Delaware business activity and a Division of Revenue business license. Describe where the business has property, employees and operations. Ask Revenue for a determination if your connection is unclear.",
        "source": 2
      },
      {
        "title": "Employees and local permissions",
        "text": "For Delaware employees, One Stop covers withholding registration and the unemployment insurance and workers’ compensation forms. Separately check the state regulated-industry list and ask the county, city or town about local licenses.",
        "source": 1
      },
      {
        "title": "Calendar entity obligations",
        "text": "Review the Division of Corporations guidance for the annual report or annual tax for your entity type. The agency distinguishes corporate franchise tax and report obligations from the annual tax for LLCs and certain partnerships.",
        "source": 0
      }
    ],
    "limits": "Confirm tax accounts, local permits and the annual obligations for the exact entity type and business activity.",
    "date": "2026-11-30"
  },
  "PA": {
    "sources": [
      {
        "title": "PA Business One-Stop Shop - Basic Business Registration Overview",
        "url": "https://business.pa.gov/register/registering-with-pennsylvania/basic-business-registration-overview/"
      },
      {
        "title": "Commercial Registered Office Providers | Department of State | Commonwealth of Pennsylvania",
        "url": "https://www.pa.gov/agencies/dos/programs/business/information-services/commercial-registered-office-providers"
      },
      {
        "title": "Annual Reports | Department of State | Commonwealth of Pennsylvania",
        "url": "https://www.pa.gov/agencies/dos/programs/business/types-of-filings-and-registrations/annual-reports"
      }
    ],
    "sections": [
      {
        "title": "Search the name and choose the registration",
        "text": "Search Pennsylvania’s business name database before filing. A sole proprietor operating under their own legal name follows a different route from an LLC filing formation documents. Check the fictitious-name instructions if the public name differs from the legal name.",
        "source": 0
      },
      {
        "title": "Use Pennsylvania’s registered office rules",
        "text": "Associations registering with the Department of State need a Pennsylvania registered office. A post office box alone is insufficient. Review the commercial registered office provider option if your association lacks an appropriate Pennsylvania address.",
        "source": 1
      },
      {
        "title": "Coordinate taxes, employment and permits",
        "text": "Use myPATH to identify Pennsylvania tax and employer registrations, including sales tax, withholding and unemployment compensation where applicable. Prepare workers’ compensation account information as directed. Contact the municipality about zoning and permits for the site.",
        "source": 0
      },
      {
        "title": "Check annual reporting",
        "text": "Use the Department of State’s annual report page to determine whether the entity must file and which filing period applies. Calendar the due date for the entity type and keep the registered office information current.",
        "source": 2
      }
    ],
    "limits": "Confirm local permits and applicable tax, coverage and annual filing dates with the offices linked in the state guidance.",
    "date": "2026-11-30"
  },
  "NJ": {
    "sources": [
      {
        "title": "Register Your Business | Business.NJ.gov",
        "url": "https://business.nj.gov/pages/register-your-business"
      },
      {
        "title": "Division of Employer Accounts | How and when to register as an employer",
        "url": "https://www.nj.gov/labor/ea/employer-services/who-qualifies/"
      },
      {
        "title": "New Jersey Treasury business formation and annual reporting",
        "url": "https://www.nj.gov/treasury/business.shtml"
      }
    ],
    "sections": [
      {
        "title": "Match the name filing to the structure",
        "text": "An LLC or corporation can start with the New Jersey Treasury name search and formation service. A sole proprietor or general partnership using a name other than the owners’ names should check the trade-name filing with the county clerk.",
        "source": 0
      },
      {
        "title": "Register taxes and employer activity",
        "text": "After formation or authorization where required, complete New Jersey’s tax and employer registration, NJ-REG. Identify taxable sales and whether the business will employ workers. Keep the registration confirmation with your formation records.",
        "source": 0
      },
      {
        "title": "Prepare for payroll",
        "text": "The Division of Employer Accounts explains when a business qualifies as a New Jersey employer and how registration reaches the division. Confirm unemployment, payroll reporting and workers’ compensation coverage before the first payroll.",
        "source": 1
      },
      {
        "title": "Maintain the entity record",
        "text": "The Treasury’s annual reporting service covers corporations and LLCs. Check the entity’s reporting schedule and registered-agent information. Ask the municipality and occupational regulator about additional permissions before opening.",
        "source": 2
      }
    ],
    "limits": "Verify agent details, current reporting instructions, local approvals and insurance rules for the activity and workforce.",
    "date": "2026-11-30"
  },
  "NY": {
    "sources": [
      {
        "title": "Start a Business in New York State | The State of New York",
        "url": "https://www.ny.gov/services/new-york-state-business-startup-guide"
      },
      {
        "title": "Forming a Limited Liability Company in New York | Department of State",
        "url": "https://dos.ny.gov/forming-limited-liability-company-new-york"
      },
      {
        "title": "FAQs: Corporations & Business Entities | Department of State",
        "url": "https://dos.ny.gov/faqs-corporations-business-entities"
      }
    ],
    "sections": [
      {
        "title": "Choose the correct filing office",
        "text": "The New York State Business Startup Guide distinguishes state entity filings from county filings for certain businesses using an assumed name. Check the instructions for the chosen structure and the county where the business operates before using a business name.",
        "source": 0
      },
      {
        "title": "Planning a New York LLC",
        "text": "The Department of State explains filing Articles of Organization and designating an address for service of process. Most new LLCs also have a publication obligation. Ask the county clerk which newspapers are designated, keep their affidavits and follow the state’s Certificate of Publication instructions.",
        "source": 1
      },
      {
        "title": "Prepare taxes, licenses and employment",
        "text": "Use the state startup guide to check permits for the activity and location and tax registration for taxable sales. Before hiring, review unemployment insurance, workers’ compensation and disability benefits coverage separately. New York City has its own business licensing resources.",
        "source": 0
      },
      {
        "title": "Maintain the state record",
        "text": "Check the Department of State’s entity FAQs for biennial statements and address updates. Make sure legal papers and state notices can reach the business after a move or change of contact.",
        "source": 2
      }
    ],
    "limits": "Verify county-specific publication arrangements, professional licensing, local permits and the applicable employer coverage.",
    "date": "2026-11-30"
  },
  "CT": {
    "sources": [
      {
        "title": "Register your business",
        "url": "https://business.ct.gov/start-your-business/register-your-business"
      },
      {
        "title": "Welcome to Business in Connecticut",
        "url": "https://portal.ct.gov/sots/business-services/bsd/welcome-to-business-in-connecticut"
      },
      {
        "title": "Employment Services",
        "url": "https://business.ct.gov/business-services/employment-services"
      },
      {
        "title": "Registering with DRS",
        "url": "https://portal.ct.gov/drs/businesses/new-business-resource-center/registering-with-drs"
      }
    ],
    "sections": [
      {
        "title": "Prepare the Connecticut filing",
        "text": "Use the state name checker before submitting a registration. Gather the business street address, an email for notices, a business contact and the NAICS industry code. Use the state checklist to find filings for the selected structure and check the agent requirements on that filing.",
        "source": 0
      },
      {
        "title": "Register state tax activity",
        "text": "Use the Department of Revenue Services registration guidance to determine which tax accounts to open through myconneCT. If you acquire an existing business, check the requirement for your own Connecticut tax registration number. Employers should review withholding before issuing pay.",
        "source": 3
      },
      {
        "title": "When hiring employees",
        "text": "Connecticut’s Employment Services page links employer registration for unemployment compensation and new-hire reporting. Check workers’ compensation coverage separately before the first shift and retain the employer account notices.",
        "source": 2
      },
      {
        "title": "Follow up after registration",
        "text": "Use the Secretary of the State’s Business Welcome Packet to review the business record, identify licenses and permits, and keep the entity in good standing. Confirm city or town requirements for the premises with the local office.",
        "source": 1
      }
    ],
    "limits": "Confirm entity-specific agent and reporting requirements, employee coverage, professional licensing and local permits.",
    "date": "2026-11-30"
  },
  "RI": {
    "sources": [
      {
        "title": "Start Your Rhode Island Business - Rhode Island - Gregg M. Amore",
        "url": "https://www.sos.ri.gov/divisions/business-services/ri-business/start-your-rhode-island-business"
      },
      {
        "title": "Business Assistant - Rhode Island - Gregg M. Amore",
        "url": "https://www.sos.ri.gov/divisions/business-services/business-assistant"
      },
      {
        "title": "RI Business - Rhode Island - Gregg M. Amore",
        "url": "https://www.sos.ri.gov/divisions/business-services/ri-business"
      }
    ],
    "sections": [
      {
        "title": "Check the entity name and agent",
        "text": "Use the Rhode Island Department of State’s formation guidance and name search. For an entity requiring a registered agent, arrange a qualifying agent with a Rhode Island street address who can accept legal papers during ordinary business hours.",
        "source": 0
      },
      {
        "title": "Register retail or employer activity",
        "text": "If you make retail sales or have employees, review the Division of Taxation’s Business Application and Registration through the state startup page. It opens sales or unemployment tax accounts according to the activity reported. Check payroll withholding and workers’ compensation separately.",
        "source": 0
      },
      {
        "title": "Build a licensing checklist",
        "text": "The Rhode Island Business Assistant tailors its checklist to the type of business and how it will operate. Follow its agency links to complete applicable filings. Contact the city or town about local licensing, including for a business run from home.",
        "source": 1
      },
      {
        "title": "Maintain registration",
        "text": "Use the Department of State’s Rhode Island Business resources to review annual reports, tax obligations and registered-agent maintenance. Revisit the Business Assistant when you add a service or expand to a different location.",
        "source": 2
      }
    ],
    "limits": "Confirm required accounts, coverage and licensing for the actual work, address and entity type.",
    "date": "2026-11-30"
  },
  "MA": {
    "sources": [
      {
        "title": "Starting a business in Massachusetts | Mass.gov",
        "url": "https://www.mass.gov/info-details/starting-a-business-in-massachusetts"
      },
      {
        "title": "Register Your Business with MassTaxConnect | Mass.gov",
        "url": "https://www.mass.gov/info-details/register-your-business-with-masstaxconnect"
      },
      {
        "title": "City of Boston business certificate guidance",
        "url": "https://www.boston.gov/permitting/permits/business-certificate"
      },
      {
        "title": "IRS directory of Massachusetts state and local business agencies",
        "url": "https://www.irs.gov/businesses/small-businesses-self-employed/massachusetts"
      }
    ],
    "sections": [
      {
        "title": "Choose state and local registrations",
        "text": "Use the Commonwealth’s startup guide to decide whether your structure files with the Secretary of the Commonwealth. Review the name search and the formation instructions for your entity, including any resident-agent information. A local business certificate can also be needed.",
        "source": 0
      },
      {
        "title": "Check a trade name with the municipality",
        "text": "Ask the clerk where the business operates about a business certificate for a trade name. For example, Boston directs businesses using a name different from their legal name to the City Clerk and directs LLCs and corporations to complete their state entity registration first. Confirm procedures with your own town or city.",
        "source": 2
      },
      {
        "title": "Open tax accounts through MassTaxConnect",
        "text": "Gather the legal name, business start date, identification and information about activities before registering with the Department of Revenue. Choose the tax types that match the business, such as withholding or sales tax. Retain any registration certificate issued.",
        "source": 1
      },
      {
        "title": "Prepare for employees and recurring filings",
        "text": "The state startup guide covers unemployment registration and workers’ compensation insurance. Before hiring, check the state employer steps and confirm your coverage. Check the Secretary of the Commonwealth’s filing instructions for continuing reports for the chosen entity.",
        "source": 0
      }
    ],
    "limits": "Confirm entity reporting, licenses and local business certificate requirements for each operating location.",
    "date": "2026-11-30"
  },
  "VT": {
    "sources": [
      {
        "title": "Domestic Formation | Secretary of State",
        "url": "https://sos.vermont.gov/business-services/business-filings/domestic-formation"
      },
      {
        "title": "Register for a Business Tax Account | Department of Taxes",
        "url": "https://tax.vermont.gov/business/register"
      },
      {
        "title": "Employer Responsibility for Unemployment Coverage | Department of Labor",
        "url": "https://labor.vermont.gov/employer-responsibility-unemployment-coverage"
      },
      {
        "title": "Business Filings | Secretary of State",
        "url": "https://sos.vermont.gov/business-services/business-filings"
      }
    ],
    "sections": [
      {
        "title": "Form or register the business name",
        "text": "Select the legal structure in the Secretary of State’s Online Business Service Center. A new Vermont entity follows the domestic formation path. An entity already formed elsewhere should check the foreign registration path. The state also provides a separate route for assumed business names.",
        "source": 0
      },
      {
        "title": "Select the activity-specific tax accounts",
        "text": "Vermont provides separate business tax accounts for sales and use, meals and rooms, and withholding. Use the Department of Taxes registration guidance to identify accounts for the business. An owner already registered with the Secretary of State can apply for a tax account separately.",
        "source": 1
      },
      {
        "title": "Review unemployment coverage before hiring",
        "text": "The Department of Labor explains which employers fall under unemployment coverage. Buying the operations of an existing employer can affect liability. Describe the acquisition or hiring plan to the department and check workers’ compensation separately.",
        "source": 2
      },
      {
        "title": "Keep the registration current",
        "text": "Use the Secretary of State’s business filings page for ongoing filings and good standing. Confirm the agent and report applicable to your entity. Ask the relevant regulator and town about permits for the activities and premises.",
        "source": 3
      }
    ],
    "limits": "Confirm insurance, recurring filings, professional licensing and local permissions with the governing offices.",
    "date": "2026-11-30"
  },
  "NH": {
    "sources": [
      {
        "title": "Business FAQs | New Hampshire Secretary of State",
        "url": "https://www.sos.nh.gov/corporations-0/business-faqs"
      },
      {
        "title": "How do I register my new business? | NH Department of Revenue Administration",
        "url": "https://www.revenue.nh.gov/faq/register-business.htm"
      },
      {
        "title": "NH Department of Labor | NH Department of Revenue Administration",
        "url": "https://www.revenue.nh.gov/resource-center/taxpayer-assistance/registering-new-business/nh-department-labor"
      },
      {
        "title": "How Do I Register as an Employer and Pay Unemployment Taxes?",
        "url": "https://www.nhes.nh.gov/media/video/documents/12-register-script.pdf#page=1"
      },
      {
        "title": "New Hampshire Business Gateway",
        "url": "https://www.nhbusinessgateway.gov/s/"
      }
    ],
    "sections": [
      {
        "title": "Use NH QuickStart and verify the name",
        "text": "The Corporation Division uses NH QuickStart for business registrations and reports. Use its business record search and determine whether a new entity or a trade name is appropriate. A corporation or LLC must maintain a registered agent to receive legal papers.",
        "source": 0
      },
      {
        "title": "Check Department of Revenue Administration obligations",
        "text": "Review the Department of Revenue Administration’s starting-business guidance for the tax forms that apply to your activity. Its instructions distinguish state tax filing from registering an entity with the Secretary of State.",
        "source": 1
      },
      {
        "title": "Set up employment obligations",
        "text": "New Hampshire Employment Security explains how to register an employer for unemployment taxes. Review this step when hiring or taking over an existing employer and keep the agency’s liability determination with payroll records.",
        "source": 3
      },
      {
        "title": "Check coverage and ongoing reports",
        "text": "Use the state Department of Labor guidance for workers’ compensation before hiring. Check the Corporation Division’s reporting schedule for your entity and confirm professional permits and municipal approvals with the appropriate office.",
        "source": 2
      },
      {
        "title": "Find licensing and employer offices",
        "source": 4,
        "text": "Visit the Business Gateway’s launch and licensing resources with a description of the work and its location. The gateway also groups employer information under Hire Employees and offers a business checklist."
      }
    ],
    "limits": "Confirm entity reporting, payroll coverage, licensed activities and town-specific requirements for your business.",
    "date": "2026-11-30"
  },
  "ME": {
    "sources": [
      {
        "title": "Maine.gov: Business: Starting a Business",
        "url": "https://www5.maine.gov/portal/business/starting.html"
      },
      {
        "title": "Trade Name Protection | SOS",
        "url": "https://www3.maine.gov/sos/corporations-commissions/business-resources-and-information/trade-name-protection"
      }
    ],
    "sections": [
      {
        "title": "Choose the name filing location",
        "text": "A sole proprietor using a trade name should check the filing with the municipal clerk where the business is located. A corporation or LLC adopting another name uses the Division of Corporations assumed-name process. The state name check does not cover all municipal trade-name filings.",
        "source": 1
      },
      {
        "title": "Prepare entity and ongoing filings",
        "text": "The Maine startup portal links the corporations search, entity filings and annual report service. Select the filing for the business structure and confirm the registered-agent or clerk details requested. Set a reminder to check the annual reporting schedule after acceptance.",
        "source": 0
      },
      {
        "title": "Prepare taxes and first payroll",
        "text": "Use Maine’s startup portal to reach Revenue Services for registration related to sales and use tax or income tax withholding. The portal also links unemployment employer services. Confirm unemployment liability and workers’ compensation coverage before hiring.",
        "source": 0
      },
      {
        "title": "Locate licenses and town approvals",
        "text": "Maine Business Answers helps identify licensing agencies for a particular business. Contact the town office about construction permits and inspections where the business will operate, including for changes to an existing building.",
        "source": 0
      }
    ],
    "limits": "Confirm professional licensing, local name and premises filings, coverage and entity deadlines with the responsible state or town office.",
    "date": "2026-11-30"
  }
};
  const library = window.NINZ_BUSINESS_REGISTRATION;
  library.version = "2.0";
  library.last_verified = "2026-11-30";
  library.next_scheduled_review = "2027-02-28";
  library.states = library.states.map(state => {
    const guide = resourceGuides[state.state_code];
    if (!guide) return { ...state, availability: state.publication_status === 'published' ? 'Guide Available' : 'Coming Soon' };
    return {
      state: state.state, state_code: state.state_code, slug: state.slug,
      publication_status: 'published', public_url: '/business-registration/' + state.slug + '/',
      availability: 'Official Resources Available', ein_module: 'ein',
      last_verified: guide.date, next_scheduled_review: '2027-02-28',
      verification_status: 'official_sources_reviewed', sections: guide.sections, limits: guide.limits,
      official_sources: guide.sources.map((source, i) => ({
        source_id: state.state_code + '-' + (i + 1), title: source.title, url: source.url,
        authority: source.url.split('/')[2], last_checked: guide.date
      }))
    };
  });
}());
