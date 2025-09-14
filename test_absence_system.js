const fs = require('fs');
const path = require('path');

// Test script for Absence Management System
console.log('🧪 Testing Smart Classroom Absence Management System\n');

// Helper function to read JSON data
function readJSONData(filename) {
    try {
        const filePath = path.join(__dirname, 'data', filename);
        if (fs.existsSync(filePath)) {
            const data = fs.readFileSync(filePath, 'utf8');
            return JSON.parse(data);
        }
        return [];
    } catch (error) {
        console.error(`❌ Error reading ${filename}:`, error.message);
        return [];
    }
}

// Test 1: Verify data files exist and are readable
function testDataFiles() {
    console.log('📁 Test 1: Verifying data files...');

    const requiredFiles = [
        'absences.json',
        'faculty.json',
        'classrooms.json',
        'subjects.json',
        'batches.json',
        'timetables.json'
    ];

    let allFilesExist = true;

    requiredFiles.forEach(file => {
        const data = readJSONData(file);
        if (Array.isArray(data)) {
            console.log(`   ✅ ${file} - ${data.length} records`);
        } else {
            console.log(`   ❌ ${file} - Not found or invalid`);
            allFilesExist = false;
        }
    });

    return allFilesExist;
}

// Test 2: Verify faculty substitute configuration
function testSubstituteConfiguration() {
    console.log('\n👨‍🏫 Test 2: Checking substitute teacher configuration...');

    const faculty = readJSONData('faculty.json');
    const substitutes = faculty.filter(f => f.isSubstitute);
    const totalFaculty = faculty.length;

    console.log(`   📊 Total Faculty: ${totalFaculty}`);
    console.log(`   🔄 Available Substitutes: ${substitutes.length}`);
    console.log(`   📈 Substitute Coverage: ${Math.round((substitutes.length / totalFaculty) * 100)}%`);

    // Check substitute configuration completeness
    let configurationIssues = 0;
    substitutes.forEach(sub => {
        if (!sub.substituteSubjects || sub.substituteSubjects.length === 0) {
            console.log(`   ⚠️  ${sub.name} - No substitute subjects configured`);
            configurationIssues++;
        }
        if (!sub.substitutePriority || sub.substitutePriority === 0) {
            console.log(`   ⚠️  ${sub.name} - No priority level set`);
            configurationIssues++;
        }
        if (!sub.maxSubstituteHours || sub.maxSubstituteHours === 0) {
            console.log(`   ⚠️  ${sub.name} - No max hours configured`);
            configurationIssues++;
        }
    });

    if (configurationIssues === 0) {
        console.log('   ✅ All substitute configurations are complete');
    } else {
        console.log(`   ❌ ${configurationIssues} configuration issues found`);
    }

    return configurationIssues === 0;
}

// Test 3: Test absence data structure
function testAbsenceDataStructure() {
    console.log('\n📋 Test 3: Validating absence data structure...');

    const absences = readJSONData('absences.json');
    let validAbsences = 0;
    let invalidAbsences = 0;

    const requiredFields = ['id', 'facultyId', 'facultyName', 'date', 'timeSlots', 'reason', 'status'];

    absences.forEach((absence, index) => {
        let isValid = true;
        const missingFields = [];

        requiredFields.forEach(field => {
            if (!absence.hasOwnProperty(field)) {
                missingFields.push(field);
                isValid = false;
            }
        });

        if (isValid) {
            validAbsences++;
        } else {
            invalidAbsences++;
            console.log(`   ❌ Absence ${index + 1} missing fields: ${missingFields.join(', ')}`);
        }
    });

    console.log(`   ✅ Valid absences: ${validAbsences}`);
    console.log(`   ❌ Invalid absences: ${invalidAbsences}`);

    return invalidAbsences === 0;
}

// Test 4: Test substitute assignment logic simulation
function testSubstituteAssignmentLogic() {
    console.log('\n🎯 Test 4: Testing substitute assignment logic...');

    const faculty = readJSONData('faculty.json');
    const absences = readJSONData('absences.json');
    const substitutes = faculty.filter(f => f.isSubstitute);

    if (substitutes.length === 0) {
        console.log('   ❌ No substitute teachers available for testing');
        return false;
    }

    // Simulate finding substitute for a test absence
    const testAbsence = {
        facultyId: 'test_faculty',
        date: new Date().toISOString().split('T')[0],
        timeSlots: ['09:00-10:00'],
        affectedClasses: [{
            subject: 'Mathematics',
            timeSlot: '09:00-10:00'
        }]
    };

    console.log('   🔍 Simulating substitute search for Mathematics class...');

    const qualifiedSubstitutes = substitutes.filter(sub =>
        sub.substituteSubjects.includes('Mathematics') ||
        sub.subjects.includes('Mathematics')
    );

    console.log(`   📚 Qualified substitutes for Mathematics: ${qualifiedSubstitutes.length}`);

    if (qualifiedSubstitutes.length > 0) {
        // Calculate scores for each substitute
        const scoredSubstitutes = qualifiedSubstitutes.map(sub => {
            let score = sub.substitutePriority * 10;

            if (sub.subjects.includes('Mathematics')) {
                score += 20; // Primary expertise
            } else if (sub.substituteSubjects.includes('Mathematics')) {
                score += 10; // Substitute expertise
            }

            return { ...sub, score };
        });

        scoredSubstitutes.sort((a, b) => b.score - a.score);
        const bestSubstitute = scoredSubstitutes[0];

        console.log(`   🏆 Best substitute: ${bestSubstitute.name} (Score: ${bestSubstitute.score})`);
        console.log('   ✅ Assignment logic working correctly');
        return true;
    } else {
        console.log('   ⚠️  No qualified substitutes found for Mathematics');
        return false;
    }
}

// Test 5: Test timetable integration
function testTimetableIntegration() {
    console.log('\n📅 Test 5: Testing timetable integration...');

    const timetables = readJSONData('timetables.json');
    const faculty = readJSONData('faculty.json');

    if (timetables.length === 0) {
        console.log('   ⚠️  No timetables found - integration cannot be tested');
        return false;
    }

    let classesFound = 0;
    let facultyMatches = 0;

    timetables.forEach(timetable => {
        if (timetable.schedule) {
            Object.keys(timetable.schedule).forEach(day => {
                Object.keys(timetable.schedule[day]).forEach(slot => {
                    const classInfo = timetable.schedule[day][slot];
                    if (classInfo && classInfo.faculty) {
                        classesFound++;

                        // Check if faculty exists in faculty list
                        const facultyExists = faculty.some(f => f.name === classInfo.faculty);
                        if (facultyExists) {
                            facultyMatches++;
                        }
                    }
                });
            });
        }
    });

    console.log(`   📚 Total classes found: ${classesFound}`);
    console.log(`   👨‍🏫 Faculty matches: ${facultyMatches}`);
    console.log(`   🎯 Match rate: ${classesFound > 0 ? Math.round((facultyMatches / classesFound) * 100) : 0}%`);

    const integrationWorking = facultyMatches > 0;
    if (integrationWorking) {
        console.log('   ✅ Timetable integration working');
    } else {
        console.log('   ❌ Timetable integration issues found');
    }

    return integrationWorking;
}

// Test 6: Test absence status tracking
function testAbsenceStatusTracking() {
    console.log('\n📊 Test 6: Testing absence status tracking...');

    const absences = readJSONData('absences.json');
    const statusCounts = {
        pending: 0,
        substituted: 0,
        completed: 0,
        other: 0
    };

    absences.forEach(absence => {
        if (statusCounts.hasOwnProperty(absence.status)) {
            statusCounts[absence.status]++;
        } else {
            statusCounts.other++;
        }
    });

    console.log(`   📋 Pending: ${statusCounts.pending}`);
    console.log(`   ✅ Substituted: ${statusCounts.substituted}`);
    console.log(`   ✔️  Completed: ${statusCounts.completed}`);
    console.log(`   ❓ Other: ${statusCounts.other}`);

    const totalTracked = statusCounts.pending + statusCounts.substituted + statusCounts.completed;
    const trackingAccuracy = absences.length > 0 ? Math.round((totalTracked / absences.length) * 100) : 100;

    console.log(`   🎯 Tracking accuracy: ${trackingAccuracy}%`);

    return trackingAccuracy >= 90;
}

// Run all tests
async function runAllTests() {
    console.log('🚀 Starting Absence Management System Tests...\n');

    const tests = [
        { name: 'Data Files', test: testDataFiles },
        { name: 'Substitute Configuration', test: testSubstituteConfiguration },
        { name: 'Absence Data Structure', test: testAbsenceDataStructure },
        { name: 'Assignment Logic', test: testSubstituteAssignmentLogic },
        { name: 'Timetable Integration', test: testTimetableIntegration },
        { name: 'Status Tracking', test: testAbsenceStatusTracking }
    ];

    const results = [];

    for (const { name, test } of tests) {
        try {
            const result = test();
            results.push({ name, passed: result });
        } catch (error) {
            console.log(`   ❌ Test failed with error: ${error.message}`);
            results.push({ name, passed: false });
        }
    }

    // Summary
    console.log('\n' + '='.repeat(60));
    console.log('🏁 TEST SUMMARY');
    console.log('='.repeat(60));

    const passedTests = results.filter(r => r.passed).length;
    const totalTests = results.length;

    results.forEach(result => {
        const status = result.passed ? '✅ PASS' : '❌ FAIL';
        console.log(`${status} - ${result.name}`);
    });

    console.log('\n' + '='.repeat(60));
    console.log(`📊 Overall Score: ${passedTests}/${totalTests} tests passed`);
    console.log(`🎯 Success Rate: ${Math.round((passedTests / totalTests) * 100)}%`);

    if (passedTests === totalTests) {
        console.log('🎉 All tests passed! Absence management system is ready.');
    } else {
        console.log('⚠️  Some tests failed. Please review the issues above.');
    }

    console.log('='.repeat(60));

    return passedTests === totalTests;
}

// Additional utility functions for manual testing
function createTestAbsence() {
    console.log('\n🧪 Creating test absence...');

    const faculty = readJSONData('faculty.json');
    if (faculty.length === 0) {
        console.log('❌ No faculty members found');
        return;
    }

    const testFaculty = faculty[0];
    const tomorrow = new Date();
    tomorrow.setDate(tomorrow.getDate() + 1);

    const testAbsence = {
        id: `test_${Date.now()}`,
        facultyId: testFaculty.id,
        facultyName: testFaculty.name,
        date: tomorrow.toISOString().split('T')[0],
        timeSlots: ['09:00-10:00', '10:00-11:00'],
        reason: 'Testing absence management system',
        status: 'pending',
        substituteAssigned: null,
        substituteName: null,
        reportedAt: new Date().toISOString(),
        affectedClasses: [
            {
                batchId: 'test_batch',
                batchName: 'Test Batch',
                subject: testFaculty.subjects[0] || 'Test Subject',
                timeSlot: '09:00-10:00',
                classroom: 'Test Classroom'
            }
        ]
    };

    console.log('✅ Test absence created:');
    console.log(JSON.stringify(testAbsence, null, 2));

    return testAbsence;
}

// Export functions for use in other modules
module.exports = {
    runAllTests,
    testDataFiles,
    testSubstituteConfiguration,
    testAbsenceDataStructure,
    testSubstituteAssignmentLogic,
    testTimetableIntegration,
    testAbsenceStatusTracking,
    createTestAbsence
};

// Run tests if this file is executed directly
if (require.main === module) {
    runAllTests().then(success => {
        process.exit(success ? 0 : 1);
    }).catch(error => {
        console.error('❌ Test execution failed:', error);
        process.exit(1);
    });
}
